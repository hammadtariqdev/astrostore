"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { getProductById } from "@/db/queries";
import { products } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { deleteUploadedImages } from "@/lib/r2";
import { productFormSchema } from "@/lib/validation";
import type { AvailabilityStatus } from "@/types/product";

export interface SaveProductResult {
  ok: boolean;
  id?: string;
  message?: string;
  /** field name -> first error message */
  errors?: Record<string, string>;
}

function refresh() {
  // Storefront pages read the database on every request, but this also clears the client router cache.
  revalidatePath("/", "layout");
}

export async function saveProduct(id: string | null, input: unknown): Promise<SaveProductResult> {
  await requireAdmin();

  const parsed = productFormSchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { ok: false, message: "Please fix the highlighted fields.", errors };
  }
  const p = parsed.data;
  const db = await getDb();

  const dupe = await db.select({ id: products.id }).from(products).where(eq(products.slug, p.slug)).limit(1);
  if (dupe[0] && dupe[0].id !== id) {
    return { ok: false, message: "Please fix the highlighted fields.", errors: { slug: "Another product already uses this URL slug" } };
  }

  const values = {
    slug: p.slug,
    name: p.name,
    shortDescription: p.shortDescription,
    description: p.description,
    category: p.category,
    sellingPrice: p.sellingPrice,
    originalPrice: p.originalPrice,
    images: p.images,
    variants: p.variants,
    specifications: p.specifications,
    features: p.features,
    availabilityStatus: p.availabilityStatus,
    featured: p.featured,
    seoTitle: p.seoTitle || p.name,
    seoDescription: p.seoDescription || p.shortDescription,
    updatedAt: new Date(),
  };

  if (id) {
    const existing = await getProductById(id);
    if (!existing) return { ok: false, message: "This product no longer exists." };
    await db.update(products).set(values).where(eq(products.id, id));
    // Remove photos that were taken off this product.
    const kept = new Set(p.images.map((i) => i.src));
    await deleteUploadedImages(existing.images.map((i) => i.src).filter((s) => !kept.has(s)));
    refresh();
    return { ok: true, id };
  }

  const newId = crypto.randomUUID();
  await db.insert(products).values({ id: newId, ...values });
  refresh();
  return { ok: true, id: newId };
}

/** Quick toggles from the products table. */
export async function quickUpdateProduct(
  id: string,
  patch: { availabilityStatus?: AvailabilityStatus; featured?: boolean },
): Promise<{ ok: boolean; message?: string }> {
  await requireAdmin();
  const product = await getProductById(id);
  if (!product) return { ok: false, message: "Product not found." };

  const status = patch.availabilityStatus ?? product.availabilityStatus;
  const live = status === "in_stock" || status === "out_of_stock";
  if (live && product.sellingPrice <= 0) return { ok: false, message: "Set a price (edit the product) before making it live." };
  if (live && product.images.length === 0) return { ok: false, message: "Add a photo (edit the product) before making it live." };

  const db = await getDb();
  await db
    .update(products)
    .set({
      ...(patch.availabilityStatus ? { availabilityStatus: patch.availabilityStatus } : {}),
      ...(patch.featured !== undefined ? { featured: patch.featured } : {}),
      updatedAt: new Date(),
    })
    .where(eq(products.id, id));
  refresh();
  return { ok: true };
}

export async function deleteProduct(id: string): Promise<{ ok: boolean; message?: string }> {
  await requireAdmin();
  const product = await getProductById(id);
  if (!product) return { ok: false, message: "Product not found." };
  const db = await getDb();
  await db.delete(products).where(eq(products.id, id));
  await deleteUploadedImages(product.images.map((i) => i.src));
  refresh();
  return { ok: true };
}
