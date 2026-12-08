import Link from "next/link";
import { HeroShowcase } from "@/components/home/hero-showcase";
import { Button } from "@/components/ui/button";
import { formatPKR } from "@/lib/currency";
import { isOrderable } from "@/lib/product-utils";
import type { Product } from "@/types/product";

export function Hero({ products }: { products: Product[] }) {
  const items = products
    .filter((p) => p.images.length > 0)
    .slice(0, 4)
    .map((p) => ({
      href: `/products/${p.slug}`,
      name: p.name,
      image: p.images[0],
      price: isOrderable(p) ? formatPKR(p.sellingPrice) : "Coming soon",
    }));

  return (
    <section className="relative overflow-hidden bg-ivory bg-[url('/brand/pattern.svg')]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-gold-bright/20 blur-3xl" />
      <svg aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-[34rem] text-gold-bright/60" viewBox="0 0 400 140" fill="none">
        <path d="M0 120C90 40 240 10 400 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M372 14l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="currentColor" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-[1.05fr_.95fr] md:py-24">
        <div>
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-forest-deep md:text-7xl">
            Useful things, <span className="italic text-forest">chosen with care.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-mute">
            Practical pieces for the home, shown clearly and priced plainly. Order online and pay in cash when it arrives.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-14 rounded-full px-8 text-base shadow-lg shadow-forest/25 transition hover:-translate-y-0.5">
              <Link href="/shop">Shop now</Link>
            </Button>
            <Button asChild variant="outline" className="h-14 rounded-full border-forest/40 bg-white/70 px-8 text-base text-forest hover:bg-white">
              <Link href="/about">Our story</Link>
            </Button>
          </div>
          <p className="mt-8 text-sm text-mute">
            Cash on delivery <span className="mx-2 text-gold">◆</span> Orders confirmed on WhatsApp <span className="mx-2 text-gold">◆</span> No account needed
          </p>
        </div>
        {items.length > 0 && <HeroShowcase items={items} />}
      </div>
    </section>
  );
}
