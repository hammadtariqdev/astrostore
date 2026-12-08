import Link from "next/link";
import { CategoryGrid } from "@/components/home/category-grid";
import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { WhatsAppCta } from "@/components/home/whatsapp-cta";
import { WhyUs } from "@/components/home/why-us";
import { ProductCard } from "@/components/products/product-card";
import { getFeaturedProducts } from "@/db/queries";

// Products come from the database, so render on each request.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await getFeaturedProducts();
  return (
    <>
      <Hero products={featured} />
      <TrustBar />
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-medium tracking-tight text-forest-deep md:text-4xl">Featured products</h2>
            <Link href="/shop" className="text-sm text-forest underline">
              View all
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      <CategoryGrid />
      <WhyUs />
      <WhatsAppCta />
    </>
  );
}
