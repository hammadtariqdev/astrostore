import "server-only";
import { getImagesBucket } from "@/db";

const PREFIX = "/api/images/";

/** `/api/images/abc.webp` -> `abc.webp`. Returns null for bundled images (`/products/...`). */
export const imageKeyFromSrc = (src: string) => (src.startsWith(PREFIX) ? src.slice(PREFIX.length) : null);

/** Best-effort cleanup of uploaded files that no product uses any more. */
export async function deleteUploadedImages(srcs: string[]) {
  const keys = srcs.map(imageKeyFromSrc).filter((k): k is string => !!k);
  if (!keys.length) return;
  try {
    const bucket = await getImagesBucket();
    await bucket.delete(keys);
  } catch (err) {
    console.error("Could not delete images from R2", err);
  }
}
