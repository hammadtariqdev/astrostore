// NEXT_PUBLIC_* values are inlined at build time. Each must be referenced literally
// (process.env.NEXT_PUBLIC_X) for Next.js to replace it.
export const config = {
  brand: process.env.NEXT_PUBLIC_BRAND_NAME || "Astro",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
  deliveryEstimate: process.env.NEXT_PUBLIC_DELIVERY_ESTIMATE || "",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
} as const;
