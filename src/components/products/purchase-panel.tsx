"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useCart } from "@/hooks/use-cart";
import { config } from "@/lib/config";
import { formatPKR } from "@/lib/currency";
import { hasGenuineDiscount, isOrderable } from "@/lib/product-utils";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
  variantId?: string;
  onVariantChange: (id: string) => void;
}

const clamp = (n: number) => Math.min(10, Math.max(1, n));

export function PurchasePanel({ product: p, variantId, onVariantChange }: Props) {
  const router = useRouter();
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [stickyVisible, setStickyVisible] = useState(false);
  const buttonsRef = useRef<HTMLDivElement>(null);

  const orderable = isOrderable(p);
  const unavailable = p.availabilityStatus !== "in_stock";
  const variant = p.variants.find((v) => v.id === variantId) ?? p.variants[0];

  // Show the sticky mobile bar once the main buttons scroll out of view.
  useEffect(() => {
    const el = buttonsRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setStickyVisible(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const act = (action: "add" | "order") => {
    add({ productId: p.id, variantId: variant?.id, quantity: qty });
    if (action === "order") router.push("/checkout");
    else toast.success("Added to your cart.");
  };

  const ask = config.whatsapp
    ? `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hello, I would like to know when "${p.name}" will be available.`)}`
    : "/contact";

  return (
    <div>
      <h1 className="font-display text-4xl font-medium tracking-tight text-forest-deep">{p.name}</h1>
      {orderable ? (
        <>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-forest">{formatPKR(p.sellingPrice)}</span>
            {hasGenuineDiscount(p) && <s className="text-mute">{formatPKR(p.originalPrice!)}</s>}
          </p>
          <p className="mt-1 text-sm text-mute">{unavailable ? "Currently unavailable" : "In stock. Cash on delivery."}</p>
        </>
      ) : (
        <p className="mt-3 text-2xl font-semibold text-gold">Coming soon</p>
      )}
      <p className="mt-4 text-mute">{p.shortDescription}</p>

      {p.variants.length === 1 && (
        <p className="mt-6 text-sm">
          <span className="font-medium">Colour:</span> {p.variants[0].label}
        </p>
      )}
      {p.variants.length > 1 && (
        <fieldset className="mt-6">
          <legend className="text-sm font-medium">
            Colour: <span>{variant?.label}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-3 p-1">
            {p.variants.map((v) => (
              <label key={v.id} className={cn("relative", !v.available && "opacity-40")}>
                <input
                  type="radio"
                  name="variant"
                  value={v.id}
                  checked={variant?.id === v.id}
                  disabled={!v.available}
                  onChange={() => onVariantChange(v.id)}
                  aria-label={v.label}
                  className="peer sr-only"
                />
                <span
                  className="block size-11 cursor-pointer rounded-full ring-1 ring-black/20 ring-offset-2 peer-checked:ring-2 peer-checked:ring-forest peer-focus-visible:ring-2 peer-focus-visible:ring-gold"
                  style={{ backgroundColor: v.colorHex ?? "#ccc" }}
                />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {orderable ? (
        <>
          <div className="mt-6">
            <Label htmlFor="qty" className="text-sm font-medium">
              Quantity
            </Label>
            <div className="mt-2 inline-flex items-center rounded-full ring-1 ring-black/20">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((n) => clamp(n - 1))} className="grid size-11 place-items-center">
                <Minus className="size-4" />
              </button>
              <input
                id="qty"
                type="number"
                min={1}
                max={10}
                value={qty}
                inputMode="numeric"
                onChange={(e) => setQty(clamp(parseInt(e.target.value, 10) || 1))}
                className="w-12 bg-transparent text-center [appearance:textfield]"
              />
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((n) => clamp(n + 1))} className="grid size-11 place-items-center">
                <Plus className="size-4" />
              </button>
            </div>
          </div>
          <div ref={buttonsRef} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="outline" disabled={unavailable} onClick={() => act("add")} className="h-12 rounded-full border-forest px-6 text-base text-forest hover:bg-forest-tint">
              Add to cart
            </Button>
            <Button type="button" disabled={unavailable} onClick={() => act("order")} className="h-12 rounded-full px-6 text-base">
              Order now
            </Button>
          </div>
          <ul className="mt-6 space-y-2 border-t border-black/10 pt-4 text-sm text-mute">
            <li>Cash on delivery. Pay when your order arrives.</li>
            <li>Delivery charges are shown at checkout before you submit.</li>
            <li>Your order is submitted for confirmation. We check availability with you before dispatch.</li>
            <li>Returns: if your order arrives wrong, different or incomplete, tell us within 7 days.</li>
          </ul>

          <div
            className={cn(
              "fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white px-4 pt-3 shadow-lg transition-transform md:hidden",
              stickyVisible ? "translate-y-0" : "translate-y-full",
            )}
            style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
            aria-hidden={!stickyVisible}
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
              <div>
                <p className="text-sm text-mute">{p.name}</p>
                <p className="font-semibold text-forest">{formatPKR(p.sellingPrice)}</p>
              </div>
              <Button type="button" disabled={unavailable} tabIndex={stickyVisible ? 0 : -1} onClick={() => act("order")} className="h-12 rounded-full px-6 text-base">
                Order now
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="mt-6 rounded-2xl bg-forest-tint p-5">
          <p className="font-medium text-forest-deep">Not available to order yet</p>
          <p className="mt-1 text-sm text-mute">We are still confirming the details of this product. Message us and we will tell you when it is ready.</p>
          <Button asChild className="mt-4 h-12 rounded-full px-6 text-base">
            <a href={ask} {...(config.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              Ask about this product
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}
