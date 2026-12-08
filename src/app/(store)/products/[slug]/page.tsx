import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/products/product-card";
import { ProductView } from "@/components/products/product-view";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getListedProducts, getProductBySlug } from "@/db/queries";
import { config } from "@/lib/config";
import { isOrderable } from "@/lib/product-utils";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  return {
    title: p.seoTitle || p.name,
    description: p.seoDescription || p.shortDescription,
    alternates: { canonical: `/products/${p.slug}` },
    robots: isOrderable(p) ? undefined : { index: false, follow: true },
    openGraph: p.images[0] ? { images: [{ url: p.images[0].src }] } : undefined,
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const orderable = isOrderable(product);
  const all = await getListedProducts();
  const related = all
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  const abs = (path: string) => new URL(path, config.siteUrl).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images.map((i) => abs(i.src)),
    brand: { "@type": "Brand", name: config.brand },
    ...(orderable && {
      offers: {
        "@type": "Offer",
        url: abs(`/products/${product.slug}`),
        priceCurrency: "PKR",
        price: product.sellingPrice,
        itemCondition: "https://schema.org/NewCondition",
        availability: product.availabilityStatus === "in_stock" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    }),
  };

  const sections = [
    { id: "description", title: "Description", show: !!product.description },
    { id: "features", title: "Features", show: product.features.length > 0 },
    { id: "specifications", title: "Specifications", show: product.specifications.length > 0 },
  ].filter((s) => s.show);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-mute">
        <Link href="/" className="hover:text-forest">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/shop" className="hover:text-forest">
          Shop
        </Link>{" "}
        / <span>{product.name}</span>
      </nav>

      <ProductView product={product} />

      {sections.length > 0 && (
        <Accordion type="multiple" defaultValue={["description", "features"]} className="mt-12 max-w-3xl space-y-3 border-0">
          {sections.map((s) => (
            <AccordionItem key={s.id} value={s.id} className="rounded-xl border border-black/10 px-4">
              <AccordionTrigger className="text-base font-medium hover:no-underline">{s.title}</AccordionTrigger>
              <AccordionContent>
                {s.id === "description" && <p className="text-mute">{product.description}</p>}
                {s.id === "features" && (
                  <ul className="list-disc space-y-1 pl-5 text-mute">
                    {product.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                {s.id === "specifications" && (
                  <dl className="divide-y divide-black/10">
                    {product.specifications.map((sp) => (
                      <div key={sp.label} className="flex justify-between gap-4 py-2 text-sm">
                        <dt className="text-mute">{sp.label}</dt>
                        <dd className="text-right">{sp.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl font-medium tracking-tight text-forest-deep md:text-4xl">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <WhatsAppFloat message={`Hello, I have a question about ${product.name}.`} lift={orderable} />
    </div>
  );
}
