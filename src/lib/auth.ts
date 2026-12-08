import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSecrets } from "@/db";

/**
 * Single-admin auth: one password (Cloudflare secret ADMIN_PASSWORD) and a signed,
 * HttpOnly session cookie. The cookie holds only an expiry time; its HMAC signature
 * (key = AUTH_SECRET) proves the server issued it.
 */
export const SESSION_COOKIE = "admin_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7; // 7 days

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function hmacKey(secret: string) {
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(payload: string, secret: string) {
  return b64url(await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(payload)));
}

/** Constant-time string comparison (avoids leaking how many characters matched). */
function safeEqual(a: string, b: string) {
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export async function checkPassword(input: string) {
  const { adminPassword, authSecret } = await getSecrets();
  if (!adminPassword || !authSecret || authSecret.length < 32) return false;
  // Compare HMACs so both sides are the same length before the constant-time compare.
  const [a, b] = await Promise.all([sign(input, authSecret), sign(adminPassword, authSecret)]);
  return safeEqual(a, b);
}

export async function createSession() {
  const { authSecret } = await getSecrets();
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = String(exp);
  const token = `${payload}.${await sign(payload, authSecret)}`;
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const { authSecret } = await getSecrets();
  if (!authSecret || authSecret.length < 32) return false;
  if (!safeEqual(signature, await sign(payload, authSecret))) return false;
  return Number(payload) > Math.floor(Date.now() / 1000);
}

/** Call at the top of every admin page and every admin Server Action / route. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
