import { getImagesBucket } from "@/db";

// Serves product photos that were uploaded from the admin dashboard (stored in R2).
export async function GET(req: Request, ctx: { params: Promise<{ key: string[] }> }) {
  const { key: parts } = await ctx.params;
  const key = parts.join("/");
  if (!/^[\w-]+\.(webp|jpg|png)$/.test(key)) return new Response("Not found", { status: 404 });

  const bucket = await getImagesBucket();
  const object = await bucket.get(key);
  if (!object) return new Response("Not found", { status: 404 });

  const etag = object.httpEtag;
  if (req.headers.get("if-none-match") === etag) return new Response(null, { status: 304 });

  return new Response(object.body, {
    headers: {
      "content-type": object.httpMetadata?.contentType ?? "application/octet-stream",
      // Keys are random and never reused, so the file can be cached forever.
      "cache-control": "public, max-age=31536000, immutable",
      etag,
      "x-content-type-options": "nosniff",
    },
  });
}
