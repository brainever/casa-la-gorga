import {
  bigint,
  date,
  int,
  mysqlEnum,
  mysqlTable,
  serial,
  text,
  timestamp,
  varchar,
  index,
} from "drizzle-orm/mysql-core";

export const bookings = mysqlTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 24 }).notNull().unique(),
    checkIn: date("check_in", { mode: "string" }).notNull(),
    checkOut: date("check_out", { mode: "string" }).notNull(),
    guests: int("guests").notNull(),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    phone: varchar("phone", { length: 60 }),
    notes: text("notes"),
    language: varchar("language", { length: 2 }).notNull().default("it"),
    paymentMethod: mysqlEnum("payment_method", ["card", "bank", "none"]).notNull(),
    status: mysqlEnum("status", [
      "awaiting_price",
      "pending_payment",
      "pending_transfer",
      "confirmed",
      "expired",
      "cancelled",
    ]).notNull(),
    totalCents: int("total_cents"),
    depositCents: int("deposit_cents"),
    stripeSessionId: varchar("stripe_session_id", { length: 255 }),
    expiresAt: timestamp("expires_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [
    index("bookings_dates_idx").on(table.checkIn, table.checkOut),
    index("bookings_stripe_idx").on(table.stripeSessionId),
  ],
);

export const bookingNights = mysqlTable(
  "booking_nights",
  {
    stayDate: date("stay_date", { mode: "string" }).primaryKey(),
    bookingId: bigint("booking_id", { mode: "number", unsigned: true }).notNull(),
  },
  (table) => [index("booking_nights_booking_idx").on(table.bookingId)],
);

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;
