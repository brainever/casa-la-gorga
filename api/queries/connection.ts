import { drizzle } from "drizzle-orm/mysql2";
import { env } from "../lib/env";
import * as schema from "@db/schema";
import * as relations from "@db/relations";
import { readFileSync } from "node:fs";
const caPath = process.env.DATABASE_CA_PATH;

const fullSchema = { ...schema, ...relations };

let instance: ReturnType<typeof drizzle<typeof fullSchema>>;

export function getDb() {
  if (!instance) {
    const useTls = process.env.DATABASE_SSL === "true";

    instance = drizzle({
      connection: {
        uri: env.databaseUrl,
        connectionLimit: 5,
        enableKeepAlive: true,
        ...(useTls
          ? {
              ssl: {
  minVersion: "TLSv1.2",
  rejectUnauthorized: true,
  ...(caPath ? { ca: readFileSync(caPath, "utf8") } : {}),
},
            }
          : {}),
      },
      mode: "planetscale",
      schema: fullSchema,
    });
  }

  return instance;
}