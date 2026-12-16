import { createRouter, publicQuery } from "./middleware";

const supported = ["it", "en", "de", "nl", "fr"] as const;
type Locale = (typeof supported)[number];

function fromCountry(country: string | null): Locale | null {
  if (!country) return null;
  switch (country.toUpperCase()) {
    case "IT": case "SM": case "VA": return "it";
    case "DE": case "AT": case "CH": case "LI": return "de";
    case "NL": case "BE": return "nl";
    case "FR": case "MC": return "fr";
    default: return "en";
  }
}

export const localeRouter = createRouter({
  detect: publicQuery.query(({ ctx }) => {
    const headers = ctx.req.headers;
    const country = headers.get("cf-ipcountry")
      || headers.get("x-country-code")
      || headers.get("x-vercel-ip-country")
      || headers.get("x-netlify-country");
    const byCountry = fromCountry(country);
    if (byCountry) return { language: byCountry, source: "country" as const };

    const accepted = headers.get("accept-language")?.toLowerCase() || "";
    const language = supported.find((item) => accepted.startsWith(item) || accepted.includes(`,${item}`)) || "en";
    return { language, source: "browser" as const };
  }),
});
