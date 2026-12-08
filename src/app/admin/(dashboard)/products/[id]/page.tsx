import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getProductById } from "@/db/queries";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-medium text-forest-deep">Edit product</h1>
      <ProductForm product={product} />
    </div>
  );
}
