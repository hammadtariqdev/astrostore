import { defineConfig } from "drizzle-kit";

// Used only to generate SQL migrations (`bun run db:generate`).
// Migrations are applied with wrangler (`bun run db:migrate:local` / `db:migrate:remote`).
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
});
