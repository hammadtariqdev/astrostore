import type { Category } from "@/types/product";

/** To add a category, add it here (the admin form and shop filter read from this list). */
export const categories: Category[] = [
  { slug: "home-essentials", name: "Home Essentials", description: "Practical everyday items for home and daily life." },
  { slug: "home-decor", name: "Home Decor", description: "Pieces that finish a room." },
];

export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
