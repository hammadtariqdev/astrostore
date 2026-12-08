"use client";

import { useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteProduct, quickUpdateProduct } from "@/actions/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { categoryName } from "@/data/categories";
import { formatPKR } from "@/lib/currency";
import type { AvailabilityStatus, Product } from "@/types/product";

const statusLabel: Record<AvailabilityStatus, string> = {
  in_stock: "In stock",
  out_of_stock: "Out of stock",
  pending: "Coming soon",
  inactive: "Hidden",
};

export function ProductsTable({ products }: { products: Product[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const run = (fn: () => Promise<{ ok: boolean; message?: string }>, success: string) =>
    startTransition(async () => {
      const res = await fn();
      if (res.ok) {
        toast.success(success);
        router.refresh();
      } else toast.error(res.message ?? "Something went wrong.");
    });

  if (products.length === 0) {
    return <p className="rounded-xl border bg-white p-8 text-center text-muted-foreground">No products yet. Add your first one.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16" />
            <TableHead>Product</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Featured</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>
                {p.images[0] ? (
                  <Image src={p.images[0].src} alt="" width={48} height={48} className="size-12 rounded-lg object-cover" />
                ) : (
                  <div className="size-12 rounded-lg bg-muted" />
                )}
              </TableCell>
              <TableCell className="max-w-64 whitespace-normal">
                <Link href={`/admin/products/${p.id}`} className="font-medium hover:underline">
                  {p.name}
                </Link>
                <p className="text-xs text-muted-foreground">/products/{p.slug}</p>
              </TableCell>
              <TableCell>{categoryName(p.category)}</TableCell>
              <TableCell>{p.sellingPrice > 0 ? formatPKR(p.sellingPrice) : <span className="text-muted-foreground">Not set</span>}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Badge variant={p.availabilityStatus === "in_stock" ? "default" : "secondary"}>{statusLabel[p.availabilityStatus]}</Badge>
                  <Switch
                    checked={p.availabilityStatus === "in_stock"}
                    disabled={pending}
                    aria-label={`${p.name}: in stock`}
                    onCheckedChange={(on) =>
                      run(() => quickUpdateProduct(p.id, { availabilityStatus: on ? "in_stock" : "out_of_stock" }), on ? "Marked in stock." : "Marked out of stock.")
                    }
                  />
                </div>
              </TableCell>
              <TableCell>
                <Switch
                  checked={p.featured}
                  disabled={pending}
                  aria-label={`${p.name}: featured on home page`}
                  onCheckedChange={(on) => run(() => quickUpdateProduct(p.id, { featured: on }), on ? "Featured." : "Removed from featured.")}
                />
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/products/${p.id}`}>Edit</Link>
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    disabled={pending}
                    onClick={() => {
                      if (window.confirm(`Delete "${p.name}"? This cannot be undone. Existing orders keep their copy of the product details.`)) {
                        run(() => deleteProduct(p.id), "Product deleted.");
                      }
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
