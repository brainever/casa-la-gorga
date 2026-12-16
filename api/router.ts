import { createRouter, publicQuery } from "./middleware";
import { bookingRouter } from "./bookingRouter";
import { localeRouter } from "./localeRouter";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  booking: bookingRouter,
  locale: localeRouter,
});

export type AppRouter = typeof appRouter;
