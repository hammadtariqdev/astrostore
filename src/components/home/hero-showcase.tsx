"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/product";

interface Item {
  href: string;
  name: string;
  image: ProductImage;
  price: string;
}

/** Rotating product spotlight. Pauses on hover/focus and respects reduced motion. */
export function HeroShowcase({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length, paused]);

  const it = items[i % items.length];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <Link href={it.href} className="group relative block overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-forest-deep/25 ring-1 ring-black/5">
        <Image
          key={it.image.src}
          src={it.image.src}
          alt={it.image.alt || it.name}
          width={800}
          height={800}
          sizes="(min-width: 768px) 45vw, 92vw"
          priority
          className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-forest-deep/90 px-5 py-4 text-ivory backdrop-blur">
          <span className="font-display text-lg leading-tight">{it.name}</span>
          <span className="shrink-0 text-sm text-gold-bright">{it.price}</span>
        </span>
      </Link>
      {items.length > 1 && (
        <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Featured products">
          {items.map((_, n) => (
            <button
              key={n}
              type="button"
              aria-label={`Show product ${n + 1}`}
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={cn("h-2.5 rounded-full transition-all", n === i ? "w-8 bg-forest" : "w-2.5 bg-forest/30")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
