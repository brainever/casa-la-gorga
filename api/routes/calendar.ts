import { Hono } from "hono";
import { createEvents, type DateArray, type EventAttributes } from "ics";
import { listConfirmedBookings } from "../queries/bookings";

export const calendarRoutes = new Hono();

function dateArray(value: string): DateArray {
  const [year, month, day] = value.split("-").map(Number);
  return [year, month, day];
}

calendarRoutes.get("/", async (c) => {
  const bookings = await listConfirmedBookings();
  const events: EventAttributes[] = bookings.map((booking) => ({
    uid: `${booking.reference}@casalagorga`,
    title: "Casa La Gorga — prenotato",
    start: dateArray(booking.checkIn),
    end: dateArray(booking.checkOut),
    startInputType: "utc",
    startOutputType: "utc",
    status: "CONFIRMED",
    transp: "OPAQUE",
  }));
  const result = createEvents(events);
  if (result.error || !result.value) throw result.error || new Error("Calendar generation failed");
  c.header("Content-Type", "text/calendar; charset=utf-8");
  c.header("Cache-Control", "no-cache");
  return c.body(result.value);
});
