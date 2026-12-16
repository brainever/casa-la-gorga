import { randomBytes } from "node:crypto";
import { TRPCError } from "@trpc/server";
import Stripe from "stripe";
import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { createBookingIfAvailable, findActiveOverlaps, updateBooking } from "./queries/bookings";
import { getExternalBusyRanges, rangesOverlap } from "./services/calendar";
import type { InsertBooking } from "@db/schema";

const daySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const staySchema = z.object({ checkIn: daySchema, checkOut: daySchema });
const bookingSchema = staySchema.extend({
  guests: z.number().int().min(1).max(6),
  fullName: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(60).optional(),
  notes: z.string().trim().max(1500).optional(),
  language: z.enum(["it", "en", "de", "nl", "fr"]),
  paymentMethod: z.enum(["card", "bank"]),
});

function validateStay({ checkIn, checkOut }: z.infer<typeof staySchema>) {
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  const today = Date.parse(new Date().toISOString().slice(0, 10) + "T00:00:00Z");
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < today || end <= start || (end - start) / 86400000 > 30) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid stay dates" });
  }
}

async function assertAvailable(checkIn: string, checkOut: string) {
  const internal = await findActiveOverlaps(checkIn, checkOut);
  const external = await getExternalBusyRanges();
  const externalConflict = external.some((range) => rangesOverlap(checkIn, checkOut, range.start, range.end));
  return internal.length === 0 && !externalConflict;
}

async function saveAvailableBooking(data: InsertBooking) {
  const booking = await createBookingIfAvailable(data);
  if (!booking) throw new TRPCError({ code: "CONFLICT", message: "Dates no longer available" });
  return booking;
}

function reference() {
  return `CLG-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
}

function nightlyRate() {
  const value = Number(process.env.NIGHTLY_RATE_CENTS);
  return Number.isInteger(value) && value > 0 ? value : null;
}

export const bookingRouter = createRouter({
  config: publicQuery.query(() => ({
    pricingConfigured: nightlyRate() !== null,
    stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY),
    bankConfigured: Boolean(process.env.BANK_IBAN && process.env.BANK_ACCOUNT_HOLDER),
  })),

  availability: publicQuery.input(staySchema).query(async ({ input }) => {
    validateStay(input);
    return { available: await assertAvailable(input.checkIn, input.checkOut) };
  }),

  create: publicQuery.input(bookingSchema).mutation(async ({ input, ctx }) => {
    validateStay(input);
    if (!(await assertAvailable(input.checkIn, input.checkOut))) {
      throw new TRPCError({ code: "CONFLICT", message: "Dates no longer available" });
    }

    const rate = nightlyRate();
    const nights = Math.round((Date.parse(input.checkOut) - Date.parse(input.checkIn)) / 86400000);
    const totalCents = rate ? rate * nights : null;
    const depositCents = totalCents ? Math.ceil(totalCents * 0.3) : null;
    const bookingReference = reference();
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const bankReady = Boolean(process.env.BANK_IBAN && process.env.BANK_ACCOUNT_HOLDER);
    const canPayOnline = rate && depositCents && ((input.paymentMethod === "card" && stripeKey) || (input.paymentMethod === "bank" && bankReady));

    if (!canPayOnline) {
      await saveAvailableBooking({
        reference: bookingReference,
        checkIn: input.checkIn,
        checkOut: input.checkOut,
        guests: input.guests,
        fullName: input.fullName,
        email: input.email,
        phone: input.phone || null,
        notes: input.notes || null,
        language: input.language,
        paymentMethod: "none",
        status: "awaiting_price",
        totalCents,
        depositCents,
      });
      return { kind: "inquiry" as const, reference: bookingReference, checkoutUrl: null, bank: null };
    }

    if (input.paymentMethod === "bank") {
      const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000);
      await saveAvailableBooking({
        reference: bookingReference,
        checkIn: input.checkIn,
        checkOut: input.checkOut,
        guests: input.guests,
        fullName: input.fullName,
        email: input.email,
        phone: input.phone || null,
        notes: input.notes || null,
        language: input.language,
        paymentMethod: "bank",
        status: "pending_transfer",
        totalCents,
        depositCents,
        expiresAt,
      });
      return {
        kind: "bank" as const,
        reference: bookingReference,
        checkoutUrl: null,
        bank: {
          accountHolder: process.env.BANK_ACCOUNT_HOLDER!,
          iban: process.env.BANK_IBAN!,
          amountCents: depositCents!,
          expiresAt,
        },
      };
    }

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
    const booking = await saveAvailableBooking({
      reference: bookingReference,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      guests: input.guests,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone || null,
      notes: input.notes || null,
      language: input.language,
      paymentMethod: "card",
      status: "pending_payment",
      totalCents,
      depositCents,
      expiresAt,
    });
    if (!booking) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

    const stripe = new Stripe(stripeKey!);
    const origin = process.env.APP_URL || new URL(ctx.req.url).origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.email,
      client_reference_id: String(booking.id),
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: depositCents!,
          product_data: { name: `Casa La Gorga — 30% · ${input.checkIn} → ${input.checkOut}` },
        },
      }],
      metadata: { bookingId: String(booking.id), reference: bookingReference },
      expires_at: Math.floor(expiresAt.getTime() / 1000),
      success_url: `${origin}/${input.language}?booking=${bookingReference}&status=success`,
      cancel_url: `${origin}/${input.language}?booking=${bookingReference}&status=cancelled`,
    });
    await updateBooking(booking.id, { stripeSessionId: session.id });
    return { kind: "card" as const, reference: bookingReference, checkoutUrl: session.url, bank: null };
  }),
});
