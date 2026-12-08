import type { Metadata } from "next";
import { ShopBrowser } from "@/components/products/shop-browser";
import { getListedProducts } from "@/db/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse our carefully selected products. Cash on delivery.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q, category } = await searchParams;
  const products = await getListedProducts();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-4xl font-medium tracking-tight text-forest-deep">Shop</h1>
      <ShopBrowser products={products} initialQuery={q ?? ""} initialCategory={category ?? ""} />
    </div>
  );
}
