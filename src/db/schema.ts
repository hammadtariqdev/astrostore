import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import type {
  AvailabilityStatus,
  ProductImage,
  ProductSpec,
  ProductVariant,
} from "@/types/product";

export const ORDER_STATUSES = ["new", "confirmed", "dispatched", "delivered", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const products = sqliteTable(
  "products",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    shortDescription: text("short_description").notNull().default(""),
    description: text("description").notNull().default(""),
    category: text("category").notNull(),
    /** PKR, whole rupees. 0 means "not priced yet". */
    sellingPrice: integer("selling_price").notNull().default(0),
    originalPrice: integer("original_price"),
    images: text("images", { mode: "json" }).$type<ProductImage[]>().notNull().default(sql`'[]'`),
    variants: text("variants", { mode: "json" }).$type<ProductVariant[]>().notNull().default(sql`'[]'`),
    specifications: text("specifications", { mode: "json" }).$type<ProductSpec[]>().notNull().default(sql`'[]'`),
    features: text("features", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    availabilityStatus: text("availability_status").$type<AvailabilityStatus>().notNull().default("pending"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    seoTitle: text("seo_title").notNull().default(""),
    seoDescription: text("seo_description").notNull().default(""),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
  },
  (t) => [index("products_status_idx").on(t.availabilityStatus), index("products_category_idx").on(t.category)],
);

export const orders = sqliteTable(
  "orders",
  {
    id: text("id").primaryKey(),
    /** Short human-friendly reference, e.g. "A1B2C3". Shown in the WhatsApp message. */
    reference: text("reference").notNull().unique(),
    status: text("status").$type<OrderStatus>().notNull().default("new"),
    fullName: text("full_name").notNull(),
    phone: text("phone").notNull(),
    altPhone: text("alt_phone"),
    city: text("city").notNull(),
    address: text("address").notNull(),
    notes: text("notes"),
    subtotal: integer("subtotal").notNull(),
    /** null means delivery has not yet been confirmed; 0 means genuinely free delivery. */
    deliveryFee: integer("delivery_fee"),
    /** null until deliveryFee is recorded; otherwise subtotal + deliveryFee. */
    total: integer("total"),
    createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
  },
  (t) => [index("orders_status_idx").on(t.status), index("orders_created_idx").on(t.createdAt)],
);

export const orderItems = sqliteTable(
  "order_items",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    orderId: text("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: text("product_id").notNull(),
    // Snapshot of what the customer saw, so later edits to a product don't rewrite history.
    name: text("name").notNull(),
    variant: text("variant"),
    quantity: integer("quantity").notNull(),
    unitPrice: integer("unit_price").notNull(),
  },
  (t) => [index("order_items_order_idx").on(t.orderId)],
);

export type ProductRow = typeof products.$inferSelect;
export type NewProductRow = typeof products.$inferInsert;
export type OrderRow = typeof orders.$inferSelect;
export type OrderItemRow = typeof orderItems.$inferSelect;
