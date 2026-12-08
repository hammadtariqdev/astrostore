import type { Product } from "@/types/product";

/** Can be ordered: listed as in stock (or out of stock) and has a real price. */
export const isOrderable = (p: Pick<Product, "availabilityStatus" | "sellingPrice">) =>
  (p.availabilityStatus === "in_stock" || p.availabilityStatus === "out_of_stock") && p.sellingPrice > 0;

/** Only show an original price when it is genuinely higher than the selling price. */
export const hasGenuineDiscount = (p: Pick<Product, "originalPrice" | "sellingPrice">) =>
  !!p.originalPrice && p.originalPrice > p.sellingPrice;

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
