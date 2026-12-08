export type AvailabilityStatus = "in_stock" | "out_of_stock" | "pending" | "inactive";

export interface ProductImage {
  /** Absolute path or URL: `/products/...` (bundled) or `/api/images/...` (uploaded to R2). */
  src: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  colorHex?: string;
  /** Must match one of the product's image `src` values so the gallery can follow the colour picker. */
  imageSrc?: string;
  available: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  category: string;
  sellingPrice: number;
  originalPrice?: number | null;
  images: ProductImage[];
  variants: ProductVariant[];
  specifications: ProductSpec[];
  features: string[];
  availabilityStatus: AvailabilityStatus;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}
