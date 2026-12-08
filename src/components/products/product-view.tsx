"use client";

import { useState } from "react";
import { ProductGallery } from "@/components/products/product-gallery";
import { PurchasePanel } from "@/components/products/purchase-panel";
import type { Product } from "@/types/product";

/** Gallery and purchase panel share the selected colour, so picking a colour shows that photo. */
export function ProductView({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id);
  const variant = product.variants.find((v) => v.id === variantId);

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <ProductGallery images={product.images} selectedSrc={variant?.imageSrc} />
      <PurchasePanel product={product} variantId={variantId} onVariantChange={setVariantId} />
    </div>
  );
}
