import { config } from "@/lib/config";
import { formatPKR } from "@/lib/currency";
import type { OrderDraft } from "@/types/order";

export const getOrderTotal = (subtotal: number, deliveryFee: number | null): number | null =>
  deliveryFee === null ? null : subtotal + deliveryFee;

export const calculateSubtotal = (lines: { unitPrice: number; quantity: number }[]) =>
  lines.reduce((total, line) => total + line.unitPrice * line.quantity, 0);

export const getPendingOrderAmounts = (subtotal: number) => ({
  subtotal,
  deliveryFee: null,
  total: null,
});

/** Returns undefined for invalid input, null for pending, or a validated whole-PKR amount. */
export const parseDeliveryFee = (rawFee: string): number | null | undefined => {
  if (rawFee === "") return null;
  if (!/^\d{1,8}$/.test(rawFee)) return undefined;
  const amount = Number(rawFee);
  return Number.isSafeInteger(amount) && amount <= 10_000_000 ? amount : undefined;
};

export function buildOrderMessage(o: OrderDraft): string {
  const lines = o.lines.map(
    (l) => `- ${l.name}${l.variant ? ` (${l.variant})` : ""} x ${l.quantity}: ${formatPKR(l.unitPrice * l.quantity)}`,
  );
  return [
    `New order request for ${config.brand}${o.reference ? ` (Ref ${o.reference})` : ""}`,
    "",
    `Name: ${o.customer.fullName}`,
    `Phone: ${o.customer.phone}`,
    ...(o.customer.altPhone ? [`Alt phone: ${o.customer.altPhone}`] : []),
    `City: ${o.customer.city}`,
    `Address: ${o.customer.address}`,
    ...(o.customer.notes ? [`Notes: ${o.customer.notes}`] : []),
    "",
    ...lines,
    "",
    `Subtotal: ${formatPKR(o.subtotal)}`,
    `Delivery: ${o.deliveryFee === null ? "Pending confirmation" : formatPKR(o.deliveryFee)}`,
    `Final payable amount: ${o.total === null ? "To be confirmed with you on WhatsApp" : formatPKR(o.total)}`,
  ].join("\n");
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;

/** Pakistani mobile numbers: accepts 0300…, 92300…, +92 300… and returns 03001234567. */
export const normalizePhone = (v: string) => v.replace(/[^\d+]/g, "").replace(/^\+?0{0,2}92/, "0");
