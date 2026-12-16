import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import Stripe from "stripe";
import { updateBookingByStripeSession } from "../queries/bookings";

export const stripeRoutes = new Hono();

stripeRoutes.post(
  "/",
  bodyLimit({ maxSize: 1024 * 1024, onError: (c) => c.body(null, 413) }),
  async (c) => {
    const secret = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const signature = c.req.header("stripe-signature");
    if (!secret || !webhookSecret || !signature) return c.json({ error: "Stripe is not configured" }, 503);

    const stripe = new Stripe(secret);
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(await c.req.text(), signature, webhookSecret);
    } catch {
      return c.json({ error: "Invalid signature" }, 400);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      await updateBookingByStripeSession(session.id, { status: "confirmed", expiresAt: null });
    }
    if (event.type === "checkout.session.expired") {
      const session = event.data.object;
      await updateBookingByStripeSession(session.id, { status: "expired" });
    }
    return c.json({ received: true });
  },
);
