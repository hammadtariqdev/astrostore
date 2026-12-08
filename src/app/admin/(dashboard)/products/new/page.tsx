import type { Metadata } from "next";
import { ProductForm } from "@/components/admin/product-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add product" };

export default async function NewProductPage() {
  await requireAdmin();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-medium text-forest-deep">Add product</h1>
      <ProductForm />
    </div>
  );
}
