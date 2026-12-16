import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { readFileSync } from "node:fs";
const caPath = process.env.DATABASE_CA_PATH;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run drizzle commands");
}

const useTls = process.env.DATABASE_SSL === "true";
const url = new URL(connectionString);

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "mysql",
  dbCredentials: useTls
    ? {
        host: url.hostname,
        port: Number(url.port || 3306),
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: url.pathname.slice(1),
        ssl: {
  minVersion: "TLSv1.2",
  rejectUnauthorized: true,
  ...(caPath ? { ca: readFileSync(caPath, "utf8") } : {}),
},
      }
    : {
        url: connectionString,
      },
});