"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { getOrderableProductsById } from "@/db/queries";
import { ORDER_STATUSES, orderItems, orders, type OrderStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { config } from "@/lib/config";
import { buildOrderMessage, calculateSubtotal, getOrderTotal, getPendingOrderAmounts, parseDeliveryFee, whatsappUrl } from "@/lib/order-utils";
import { orderInputSchema } from "@/lib/validation";

export type PlaceOrderResult =
  | { ok: true; reference: string; whatsappUrl: string; message: string }
  | { ok: false; message: string; errors?: Record<string, string> };

// No 0/O/1/I so a reference read aloud over WhatsApp is hard to mix up.
const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeReference() {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join("");
}

/**
 * Validates the cart, prices it from the database (never trusting prices sent by the browser),
 * saves the order, and returns the WhatsApp link with the prepared message.
 */
export async function placeOrder(input: unknown): Promise<PlaceOrderResult> {
  if (!config.whatsapp) return { ok: false, message: "Ordering is not available right now. Please contact us directly." };

  const parsed = orderInputSchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] === "customer" ? String(issue.path[1]) : "items";
      errors[key] ??= issue.message;
    }
    return { ok: false, message: "Please check the highlighted details.", errors };
  }
  const { customer, items } = parsed.data;

  const byId = await getOrderableProductsById([...new Set(items.map((i) => i.productId))]);
  const lines: { productId: string; name: string; variant?: string; quantity: number; unitPrice: number }[] = [];
  for (const item of items) {
    const product = byId.get(item.productId);
    if (!product) return { ok: false, message: "A product in your cart is no longer available. Please review your cart." };
    if (product.availabilityStatus !== "in_stock") return { ok: false, message: `"${product.name}" is currently unavailable. Please remove it from your cart.` };

    let variantLabel: string | undefined;
    if (product.variants.length > 0) {
      const variant = product.variants.find((v) => v.id === item.variantId);
      if (!variant || !variant.available) return { ok: false, message: `The selected colour of "${product.name}" is unavailable. Please choose another.` };
      variantLabel = variant.label;
    }
    lines.push({ productId: product.id, name: product.name, variant: variantLabel, quantity: item.quantity, unitPrice: product.sellingPrice });
  }

  const { subtotal, deliveryFee, total } = getPendingOrderAmounts(calculateSubtotal(lines));

  const db = await getDb();
  const orderId = crypto.randomUUID();
  let reference = makeReference();

  const insert = (ref: string) =>
    db.batch([
      db.insert(orders).values({
        id: orderId,
        reference: ref,
        fullName: customer.fullName,
        phone: customer.phone,
        altPhone: customer.altPhone ?? null,
        city: customer.city,
        address: customer.address,
        notes: customer.notes ?? null,
        subtotal,
        deliveryFee,
        total,
      }),
      db.insert(orderItems).values(
        lines.map((l) => ({ orderId, productId: l.productId, name: l.name, variant: l.variant ?? null, quantity: l.quantity, unitPrice: l.unitPrice })),
      ),
    ]);

  try {
    await insert(reference);
  } catch {
    // Extremely unlikely reference collision: try once more with a new one.
    reference = makeReference();
    try {
      await insert(reference);
    } catch (err) {
      console.error("placeOrder failed", err);
      return { ok: false, message: "We could not save your order. Please try again in a moment." };
    }
  }

  const message = buildOrderMessage({
    reference,
    customer,
    lines: lines.map(({ name, variant, quantity, unitPrice }) => ({ name, variant, quantity, unitPrice })),
    subtotal,
    deliveryFee,
    total,
  });
  return { ok: true, reference, message, whatsappUrl: whatsappUrl(message) };
}

export async function updateOrderDeliveryFee(id: string, rawFee: string): Promise<{ ok: boolean; message?: string }> {
  await requireAdmin();
  const deliveryFee = parseDeliveryFee(rawFee);
  if (deliveryFee === undefined) {
    return { ok: false, message: "Enter a whole-rupee delivery fee between 0 and 10,000,000, or leave it blank to mark it pending." };
  }
  const db = await getDb();
  const [existing] = await db.select({ subtotal: orders.subtotal }).from(orders).where(eq(orders.id, id)).limit(1);
  if (!existing) return { ok: false, message: "Order not found." };
  await db.update(orders).set({ deliveryFee, total: getOrderTotal(existing.subtotal, deliveryFee) }).where(eq(orders.id, id));
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin/orders");
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<{ ok: boolean; message?: string }> {
  await requireAdmin();
  if (!ORDER_STATUSES.includes(status)) return { ok: false, message: "Invalid status." };
  const db = await getDb();
  await db.update(orders).set({ status }).where(eq(orders.id, id));
  revalidatePath("/admin", "layout");
  return { ok: true };
}
