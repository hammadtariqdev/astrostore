import type { MetadataRoute } from "next";
import { getListedProducts } from "@/db/queries";
import { config } from "@/lib/config";
import { isOrderable } from "@/lib/product-utils";

export const dynamic = "force-dynamic";

const staticPaths = ["", "/shop", "/about", "/contact", "/policies/shipping", "/policies/returns", "/policies/privacy", "/policies/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = (await getListedProducts()).filter(isOrderable);
  return [
    ...staticPaths.map((p) => ({ url: `${config.siteUrl}${p}` })),
    ...products.map((p) => ({ url: `${config.siteUrl}/products/${p.slug}` })),
  ];
}
