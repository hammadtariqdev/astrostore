import type { Metadata } from "next";
import { CheckoutForm, type Catalog } from "@/components/checkout/checkout-form";
import { getListedProducts } from "@/db/queries";
import { isOrderable } from "@/lib/product-utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default async function CheckoutPage() {
  const products = (await getListedProducts()).filter(isOrderable);
  // Only what the cart needs to render: names, prices and thumbnails. Prices are re-checked on the server when the order is placed.
  const catalog: Catalog = Object.fromEntries(
    products.map((p) => [
      p.id,
      {
        name: p.name,
        price: p.sellingPrice,
        image: p.images[0]?.src ?? "/brand/icon-only.png",
        available: p.availabilityStatus === "in_stock",
        variants: Object.fromEntries(p.variants.map((v) => [v.id, { label: v.label, image: v.imageSrc ?? p.images[0]?.src ?? "/brand/icon-only.png", available: v.available }])),
      },
    ]),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-4xl font-medium tracking-tight text-forest-deep">Checkout</h1>
      <CheckoutForm catalog={catalog} />
    </div>
  );
}
