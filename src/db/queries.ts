import "server-only";
import { and, desc, eq, inArray, ne } from "drizzle-orm";
import { getDb } from "@/db";
import { orderItems, orders, products, type OrderStatus, type ProductRow } from "@/db/schema";
import { isOrderable } from "@/lib/product-utils";
import type { Product } from "@/types/product";

const toProduct = (r: ProductRow): Product => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  description: r.description,
  shortDescription: r.shortDescription,
  category: r.category,
  sellingPrice: r.sellingPrice,
  originalPrice: r.originalPrice,
  images: r.images ?? [],
  variants: r.variants ?? [],
  specifications: r.specifications ?? [],
  features: r.features ?? [],
  availabilityStatus: r.availabilityStatus,
  featured: r.featured,
  seoTitle: r.seoTitle,
  seoDescription: r.seoDescription,
});

/* ---------- Storefront ---------- */

/** Shown on the site. Pending products appear as "Coming soon" and cannot be ordered. */
export async function getListedProducts(): Promise<Product[]> {
  const db = await getDb();
  const rows = await db
    .select()
    .from(products)
    .where(ne(products.availabilityStatus, "inactive"))
    .orderBy(desc(products.featured), desc(products.createdAt));
  return rows.map(toProduct);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await getListedProducts()).filter((p) => p.featured);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const db = await getDb();
  const [row] = await db
    .select()
    .from(products)
    .where(and(eq(products.slug, slug), ne(products.availabilityStatus, "inactive")))
    .limit(1);
  return row ? toProduct(row) : undefined;
}

/** Products that can be ordered right now, keyed by id. Used to price orders on the server. */
export async function getOrderableProductsById(ids: string[]): Promise<Map<string, Product>> {
  if (!ids.length) return new Map();
  const db = await getDb();
  const rows = await db.select().from(products).where(inArray(products.id, ids));
  return new Map(rows.map(toProduct).filter(isOrderable).map((p) => [p.id, p]));
}

/* ---------- Admin ---------- */

export async function getAllProducts(): Promise<Product[]> {
  const db = await getDb();
  const rows = await db.select().from(products).orderBy(desc(products.createdAt));
  return rows.map(toProduct);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const db = await getDb();
  const [row] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return row ? toProduct(row) : undefined;
}

export async function listOrders(status?: OrderStatus) {
  const db = await getDb();
  return db
    .select()
    .from(orders)
    .where(status ? eq(orders.status, status) : undefined)
    .orderBy(desc(orders.createdAt))
    .limit(200);
}

export async function getOrderWithItems(id: string) {
  const db = await getDb();
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
  if (!order) return undefined;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, id));
  return { order, items };
}

export async function getDashboardCounts() {
  const db = await getDb();
  const [allProducts, allOrders] = await Promise.all([
    db.select({ status: products.availabilityStatus }).from(products),
    db.select({ status: orders.status, total: orders.total }).from(orders),
  ]);
  return {
    products: allProducts.length,
    live: allProducts.filter((p) => p.status === "in_stock").length,
    newOrders: allOrders.filter((o) => o.status === "new").length,
    orders: allOrders.length,
  };
}
