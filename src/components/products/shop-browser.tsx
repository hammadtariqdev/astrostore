"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categories } from "@/data/categories";
import { isOrderable } from "@/lib/product-utils";
import type { Product } from "@/types/product";

const PAGE = 12;
const selectClass =
  "h-10 w-full rounded-xl border border-input bg-white px-3 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

interface Props {
  products: Product[];
  initialQuery?: string;
  initialCategory?: string;
}

export function ShopBrowser({ products, initialQuery = "", initialCategory = "" }: Props) {
  const validCategory = categories.some((c) => c.slug === initialCategory) ? initialCategory : "";
  const [q, setQ] = useState(initialQuery);
  const [category, setCategory] = useState(validCategory);
  const [sort, setSort] = useState("featured");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [shown, setShown] = useState(PAGE);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (window.location.hash === "#search") searchRef.current?.focus();
  }, []);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const lo = Number(min) || 0;
    const hi = Number(max) || Infinity;
    // Products that can't be ordered yet sort last when ordering by price.
    const price = (p: Product) => (isOrderable(p) ? p.sellingPrice : 9_999_999);
    const filtered = products.filter(
      (p) =>
        (!term || p.name.toLowerCase().includes(term) || p.shortDescription.toLowerCase().includes(term)) &&
        (!category || p.category === category) &&
        price(p) >= lo &&
        price(p) <= hi,
    );
    // `products` arrives ordered featured-first, newest-first, so "featured" keeps that order.
    if (sort === "price-asc") filtered.sort((a, b) => price(a) - price(b));
    if (sort === "price-desc") filtered.sort((a, b) => price(b) - price(a));
    return filtered;
  }, [products, q, category, sort, min, max]);

  const reset = () => {
    setQ("");
    setCategory("");
    setMin("");
    setMax("");
    setSort("featured");
    setShown(PAGE);
  };
  const onFilter = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setShown(PAGE);
  };

  return (
    <div>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Label htmlFor="search" className="sr-only">
            Search products
          </Label>
          <Input id="search" ref={searchRef} type="search" placeholder="Search products" value={q} onChange={(e) => onFilter(setQ)(e.target.value)} className="h-10 rounded-xl bg-white px-3 text-base" />
        </div>
        <div>
          <Label htmlFor="cat" className="sr-only">
            Category
          </Label>
          <select id="cat" value={category} onChange={(e) => onFilter(setCategory)(e.target.value)} className={selectClass}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="sort" className="sr-only">
            Sort by
          </Label>
          <select id="sort" value={sort} onChange={(e) => onFilter(setSort)(e.target.value)} className={selectClass}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
        <div className="flex gap-2">
          <Label htmlFor="min" className="sr-only">
            Minimum price
          </Label>
          <Input id="min" type="number" min={0} inputMode="numeric" placeholder="Min Rs." value={min} onChange={(e) => onFilter(setMin)(e.target.value)} className="h-10 rounded-xl bg-white px-3 text-base" />
          <Label htmlFor="max" className="sr-only">
            Maximum price
          </Label>
          <Input id="max" type="number" min={0} inputMode="numeric" placeholder="Max Rs." value={max} onChange={(e) => onFilter(setMax)(e.target.value)} className="h-10 rounded-xl bg-white px-3 text-base" />
        </div>
      </form>

      <p role="status" className="mt-4 text-sm text-mute">
        {list.length} {list.length === 1 ? "product" : "products"}
      </p>

      {list.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {list.slice(0, shown).map((p, i) => (
            <li key={p.id}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl bg-forest-tint p-8 text-center">
          <p className="font-medium">No products match your filters.</p>
          <Button type="button" variant="outline" onClick={reset} className="mt-3 h-11 rounded-full border-forest px-5 text-forest">
            Clear filters
          </Button>
        </div>
      )}

      {list.length > shown && (
        <div className="mt-8 text-center">
          <Button type="button" variant="outline" onClick={() => setShown((n) => n + PAGE)} className="h-12 rounded-full border-forest px-7 text-base text-forest hover:bg-forest-tint">
            Show more products
          </Button>
        </div>
      )}
    </div>
  );
}
