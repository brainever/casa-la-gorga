import ICAL from "ical.js";

export type CalendarRange = { start: string; end: string; source: string };

const cache = new Map<string, { expires: number; ranges: CalendarRange[] }>();
const CACHE_MS = 10 * 60 * 1000;

function isoDay(value: Date) {
  return value.toISOString().slice(0, 10);
}

async function fetchCalendar(name: string, url: string): Promise<CalendarRange[]> {
  const cached = cache.get(url);
  if (cached && cached.expires > Date.now()) return cached.ranges;

  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`${name} calendar returned ${response.status}`);
  const parsed = ICAL.parse(await response.text());
  const component = new ICAL.Component(parsed);
  const events = component.getAllSubcomponents("vevent");
  const ranges = events.flatMap((item) => {
    const event = new ICAL.Event(item);
    if (!event.startDate || !event.endDate) return [];
    return [{
      start: isoDay(event.startDate.toJSDate()),
      end: isoDay(event.endDate.toJSDate()),
      source: name,
    }];
  });
  cache.set(url, { expires: Date.now() + CACHE_MS, ranges });
  return ranges;
}

export async function getExternalBusyRanges(): Promise<CalendarRange[]> {
  const sources = [
    ["Booking", process.env.BOOKING_ICAL_URL],
    ["Airbnb", process.env.AIRBNB_ICAL_URL],
  ].filter((source): source is [string, string] => Boolean(source[1]));

  const results = await Promise.allSettled(sources.map(([name, url]) => fetchCalendar(name, url)));
  const failedSources = results.flatMap((result, index) => result.status === "rejected" ? [sources[index][0]] : []);
  if (failedSources.length > 0) {
    throw new Error(`External calendar unavailable: ${failedSources.join(", ")}`);
  }
  return results.flatMap((result) => result.status === "fulfilled" ? result.value : []);
}

export function rangesOverlap(startA: string, endA: string, startB: string, endB: string) {
  return startA < endB && endA > startB;
}
