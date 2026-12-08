import { z } from "zod";
import { normalizePhone } from "@/lib/order-utils";
import { categories } from "@/data/categories";

/* ---------- Products (admin form) ---------- */

const imageSrc = z.string().regex(/^\/(products|api\/images)\/[\w./-]+$/, "Invalid image path");

export const productImageSchema = z.object({
  src: imageSrc,
  alt: z.string().trim().max(200).default(""),
});

export const productVariantSchema = z.object({
  id: z.string().trim().min(1).max(40).regex(/^[a-z0-9-]+$/, "Variant id: lowercase letters, numbers, dashes"),
  label: z.string().trim().min(1, "Variant needs a label").max(60),
  colorHex: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .optional(),
  imageSrc: imageSrc.optional(),
  available: z.boolean(),
});

const money = z.coerce.number().int("Whole rupees only").min(0).max(10_000_000);

export const productFormSchema = z
  .object({
    name: z.string().trim().min(3, "Enter a product name").max(150),
    slug: z
      .string()
      .trim()
      .min(2, "Enter a URL slug")
      .max(80)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes"),
    shortDescription: z.string().trim().max(300).default(""),
    description: z.string().trim().max(5000).default(""),
    category: z.enum(categories.map((c) => c.slug) as [string, ...string[]], "Choose a category"),
    sellingPrice: money,
    originalPrice: z
      .union([z.literal(""), money])
      .transform((v) => (v === "" || v === 0 ? null : v))
      .nullable(),
    availabilityStatus: z.enum(["in_stock", "out_of_stock", "pending", "inactive"]),
    featured: z.boolean(),
    seoTitle: z.string().trim().max(120).default(""),
    seoDescription: z.string().trim().max(300).default(""),
    features: z.array(z.string().trim().min(1).max(200)).max(20),
    specifications: z.array(z.object({ label: z.string().trim().min(1).max(60), value: z.string().trim().min(1).max(200) })).max(30),
    images: z.array(productImageSchema).max(12),
    variants: z.array(productVariantSchema).max(20),
  })
  .superRefine((p, ctx) => {
    const live = p.availabilityStatus === "in_stock" || p.availabilityStatus === "out_of_stock";
    if (live && p.sellingPrice <= 0) {
      ctx.addIssue({ code: "custom", path: ["sellingPrice"], message: "Set a price before making this product live" });
    }
    if (live && p.images.length === 0) {
      ctx.addIssue({ code: "custom", path: ["images"], message: "Add at least one photo before making this product live" });
    }
    if (p.originalPrice && p.originalPrice <= p.sellingPrice) {
      ctx.addIssue({ code: "custom", path: ["originalPrice"], message: "Original price must be higher than the selling price (or leave it empty)" });
    }
    const ids = p.variants.map((v) => v.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({ code: "custom", path: ["variants"], message: "Variant ids must be unique" });
    }
  });

export type ProductFormInput = z.infer<typeof productFormSchema>;

/* ---------- Orders (checkout) ---------- */

export const customerSchema = z.object({
  fullName: z.string().trim().min(3, "Enter your full name.").max(100),
  phone: z
    .string()
    .transform(normalizePhone)
    .refine((v) => /^03\d{9}$/.test(v), "Enter a valid mobile number, for example 0300 1234567."),
  altPhone: z
    .string()
    .trim()
    .transform((v) => (v ? normalizePhone(v) : ""))
    .refine((v) => !v || /^0\d{9,10}$/.test(v), "Enter a valid phone number or leave this empty.")
    .transform((v) => v || undefined),
  city: z.string().trim().min(2, "Enter your city.").max(60),
  address: z.string().trim().min(10, "Enter your full address with house, street and area.").max(400),
  notes: z
    .string()
    .trim()
    .max(400)
    .transform((v) => v || undefined),
});

export const orderInputSchema = z.object({
  customer: customerSchema,
  items: z
    .array(
      z.object({
        productId: z.string().min(1).max(64),
        variantId: z.string().max(40).optional(),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1, "Your cart is empty.")
    .max(20),
});

export type OrderInput = z.input<typeof orderInputSchema>;
