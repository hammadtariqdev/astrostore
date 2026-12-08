import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

/** Drizzle client bound to the D1 database (`DB` binding in wrangler.jsonc). */
export async function getDb() {
  const { env } = await getCloudflareContext({ async: true });
  return drizzle(env.DB, { schema });
}

/** The R2 bucket that stores admin-uploaded product photos (`PRODUCT_IMAGES` binding). */
export async function getImagesBucket() {
  const { env } = await getCloudflareContext({ async: true });
  return env.PRODUCT_IMAGES;
}

/** Secrets set with `wrangler secret put` (or .dev.vars locally). */
export async function getSecrets() {
  const { env } = await getCloudflareContext({ async: true });
  return { adminPassword: env.ADMIN_PASSWORD, authSecret: env.AUTH_SECRET };
}
