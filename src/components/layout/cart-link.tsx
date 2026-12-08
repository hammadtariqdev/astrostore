"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/checkout"
      aria-label={count > 0 ? `Shopping cart, ${count} items` : "Shopping cart"}
      className="relative grid size-11 place-items-center rounded-full hover:bg-forest-tint"
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs text-white">{count}</span>
      )}
    </Link>
  );
}
