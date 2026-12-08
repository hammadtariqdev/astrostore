"use client";

import { usePathname } from "next/navigation";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";

/** Floating WhatsApp button for generic pages. Product pages render their own (with a product-specific message and a lift above the sticky buy bar); checkout has none. */
export function WhatsAppFloatAuto() {
  const pathname = usePathname();
  if (pathname === "/checkout" || pathname.startsWith("/products/")) return null;
  return <WhatsAppFloat />;
}
