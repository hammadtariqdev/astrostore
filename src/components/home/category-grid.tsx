import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";

const art: Record<string, string> = {
  "home-essentials": "/illustrations/essentials.svg",
  "home-decor": "/illustrations/decor.svg",
};

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-20">
      <h2 className="font-display text-3xl font-medium tracking-tight text-forest-deep md:text-4xl">Shop by category</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/shop?category=${c.slug}`}
            className="group overflow-hidden rounded-[2rem] bg-white ring-1 ring-forest/10 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10"
          >
            {art[c.slug] && (
              <Image
                src={art[c.slug]}
                alt=""
                width={480}
                height={320}
                className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105"
              />
            )}
            <div className="flex items-end justify-between gap-4 p-6">
              <div>
                <h3 className="font-display text-2xl text-forest-deep">{c.name}</h3>
                <p className="mt-1 text-sm text-mute">{c.description}</p>
              </div>
              <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-white transition group-hover:bg-gold">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
