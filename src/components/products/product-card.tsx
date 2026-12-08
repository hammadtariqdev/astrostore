import Image from "next/image";
import Link from "next/link";
import { formatPKR } from "@/lib/currency";
import { hasGenuineDiscount, isOrderable } from "@/lib/product-utils";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: Props) {
  const img = product.images[0];
  const orderable = isOrderable(product);
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-3xl bg-white p-3 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10"
    >
      <div className="aspect-square overflow-hidden rounded-2xl bg-ivory">
        {img && (
          <Image
            src={img.src}
            alt={img.alt}
            width={600}
            height={600}
            sizes="(min-width: 1024px) 25vw, 50vw"
            priority={priority}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>
      <h3 className="mt-3 font-display text-lg leading-snug text-forest-deep">{product.name}</h3>
      <p className="mt-1 flex items-baseline gap-2">
        {orderable ? (
          <>
            <span className="text-lg font-semibold text-forest">{formatPKR(product.sellingPrice)}</span>
            {hasGenuineDiscount(product) && <s className="text-sm text-mute">{formatPKR(product.originalPrice!)}</s>}
          </>
        ) : (
          <span className="text-sm font-medium text-gold">Coming soon</span>
        )}
      </p>
      {orderable && product.availabilityStatus === "out_of_stock" && <p className="text-sm text-mute">Currently unavailable</p>}
    </Link>
  );
}
