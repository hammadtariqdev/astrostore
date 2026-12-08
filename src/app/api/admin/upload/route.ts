import { getImagesBucket } from "@/db";
import { isAdmin } from "@/lib/auth";

const MAX_BYTES = 3 * 1024 * 1024; // The admin form compresses to WebP first, so real files are far smaller.
const TYPES: Record<string, string> = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };

export async function POST(req: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Not signed in." }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file received." }, { status: 400 });

  const ext = TYPES[file.type];
  if (!ext) return Response.json({ error: "Use a JPEG, PNG or WebP image." }, { status: 415 });
  if (file.size > MAX_BYTES) return Response.json({ error: "Image is too large (max 3 MB)." }, { status: 413 });

  const key = `${crypto.randomUUID()}.${ext}`;
  const bucket = await getImagesBucket();
  await bucket.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });

  return Response.json({ src: `/api/images/${key}` });
}
