import { and, asc, eq, gt, inArray, isNotNull, lt, lte, or } from "drizzle-orm";
import { bookingNights, bookings, type InsertBooking } from "@db/schema";
import { getDb } from "./connection";

function stayNights(checkIn: string, checkOut: string) {
  const dates: string[] = [];
  for (let time = Date.parse(`${checkIn}T00:00:00Z`); time < Date.parse(`${checkOut}T00:00:00Z`); time += 86400000) {
    dates.push(new Date(time).toISOString().slice(0, 10));
  }
  return dates;
}

function isAvailabilityConflict(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  if ("code" in error) {
    const code = error.code;
    if (code === "ER_DUP_ENTRY" || code === "ER_LOCK_DEADLOCK" || code === "ER_LOCK_WAIT_TIMEOUT" || code === 9007) return true;
  }
  if ("message" in error && typeof error.message === "string" && /duplicate entry|write conflict|deadlock/i.test(error.message)) return true;
  return "cause" in error ? isAvailabilityConflict(error.cause) : false;
}

export async function findActiveOverlaps(checkIn: string, checkOut: string) {
  return getDb()
    .select({ id: bookings.id })
    .from(bookings)
    .where(
      and(
        lt(bookings.checkIn, checkOut),
        gt(bookings.checkOut, checkIn),
        inArray(bookings.status, ["pending_payment", "pending_transfer", "confirmed"]),
        or(eq(bookings.status, "confirmed"), gt(bookings.expiresAt, new Date())),
      ),
    )
    .limit(1);
}

export async function createBookingIfAvailable(data: InsertBooking) {
  let id: number | null;
  try {
    id = await getDb().transaction(async (tx) => {
      const expired = await tx
        .select({ id: bookings.id })
        .from(bookings)
        .where(and(
          inArray(bookings.status, ["pending_payment", "pending_transfer"]),
          isNotNull(bookings.expiresAt),
          lte(bookings.expiresAt, new Date()),
        ));
      if (expired.length > 0) {
        const expiredIds = expired.map((booking) => booking.id);
        await tx.delete(bookingNights).where(inArray(bookingNights.bookingId, expiredIds));
        await tx.update(bookings).set({ status: "expired" }).where(inArray(bookings.id, expiredIds));
      }

      const overlaps = await tx
        .select({ id: bookings.id })
        .from(bookings)
        .where(
          and(
            lt(bookings.checkIn, data.checkOut),
            gt(bookings.checkOut, data.checkIn),
            inArray(bookings.status, ["pending_payment", "pending_transfer", "confirmed"]),
            or(eq(bookings.status, "confirmed"), gt(bookings.expiresAt, new Date())),
          ),
        )
        .limit(1);
      if (overlaps.length > 0) return null;

      const [created] = await tx.insert(bookings).values(data).$returningId();
      if (data.status === "pending_payment" || data.status === "pending_transfer" || data.status === "confirmed") {
        await tx.insert(bookingNights).values(stayNights(data.checkIn, data.checkOut).map((stayDate) => ({
          stayDate,
          bookingId: created.id,
        })));
      }
      return created.id;
    });
  } catch (error) {
    if (isAvailabilityConflict(error)) return null;
    throw error;
  }

  if (id === null) return null;
  return getDb().query.bookings.findFirst({ where: eq(bookings.id, id) });
}

export async function updateBooking(id: number, data: Partial<InsertBooking>) {
  await getDb().update(bookings).set(data).where(eq(bookings.id, id));
  return getDb().query.bookings.findFirst({ where: eq(bookings.id, id) });
}

export async function updateBookingByStripeSession(sessionId: string, data: Partial<InsertBooking>) {
  await getDb().transaction(async (tx) => {
    const booking = await tx.query.bookings.findFirst({ where: eq(bookings.stripeSessionId, sessionId) });
    if (!booking) return;

    if (data.status === "expired" || data.status === "cancelled") {
      await tx.delete(bookingNights).where(eq(bookingNights.bookingId, booking.id));
    }
    if (data.status === "confirmed") {
      const existingHold = await tx.select({ stayDate: bookingNights.stayDate }).from(bookingNights).where(eq(bookingNights.bookingId, booking.id)).limit(1);
      if (existingHold.length === 0) {
        await tx.insert(bookingNights).values(stayNights(booking.checkIn, booking.checkOut).map((stayDate) => ({
          stayDate,
          bookingId: booking.id,
        })));
      }
    }
    await tx.update(bookings).set(data).where(eq(bookings.id, booking.id));
  });
}

export async function listConfirmedBookings() {
  return getDb()
    .select()
    .from(bookings)
    .where(eq(bookings.status, "confirmed"))
    .orderBy(asc(bookings.checkIn));
}
