"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { saveProduct } from "@/actions/products";
import { ProductImagesField } from "@/components/admin/product-images-field";
import { ProductVariantsField } from "@/components/admin/product-variants-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { categories } from "@/data/categories";
import { slugify } from "@/lib/product-utils";
import type { AvailabilityStatus, Product, ProductImage, ProductVariant } from "@/types/product";

const statuses: { value: AvailabilityStatus; label: string; help: string }[] = [
  { value: "in_stock", label: "In stock", help: "Live. Customers can order it." },
  { value: "out_of_stock", label: "Out of stock", help: "Visible with a price, but cannot be ordered." },
  { value: "pending", label: "Coming soon", help: "Visible as “Coming soon”. Cannot be ordered." },
  { value: "inactive", label: "Hidden", help: "Not shown on the store at all." },
];

const specsToText = (s: Product["specifications"]) => s.map((x) => `${x.label}: ${x.value}`).join("\n");
const textToSpecs = (t: string) =>
  t
    .split("\n")
    .map((line) => {
      const i = line.indexOf(":");
      return i > 0 ? { label: line.slice(0, i).trim(), value: line.slice(i + 1).trim() } : null;
    })
    .filter((s): s is { label: string; value: string } => !!s && !!s.label && !!s.value);
const textToLines = (t: string) => t.split("\n").map((l) => l.trim()).filter(Boolean);

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [shortDescription, setShortDescription] = useState(product?.shortDescription ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [category, setCategory] = useState(product?.category ?? categories[0].slug);
  const [sellingPrice, setSellingPrice] = useState(product?.sellingPrice ? String(product.sellingPrice) : "");
  const [originalPrice, setOriginalPrice] = useState(product?.originalPrice ? String(product.originalPrice) : "");
  const [status, setStatus] = useState<AvailabilityStatus>(product?.availabilityStatus ?? "pending");
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [seoTitle, setSeoTitle] = useState(product?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(product?.seoDescription ?? "");
  const [featuresText, setFeaturesText] = useState(product?.features.join("\n") ?? "");
  const [specsText, setSpecsText] = useState(product ? specsToText(product.specifications) : "");
  const [images, setImages] = useState<ProductImage[]>(product?.images ?? []);
  const [variants, setVariants] = useState<ProductVariant[]>(product?.variants ?? []);

  const err = (key: string) =>
    errors[key] ? (
      <p id={`${key}-err`} role="alert" className="text-sm text-red-700">
        {errors[key]}
      </p>
    ) : null;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setFormError("");
    startTransition(async () => {
      const res = await saveProduct(product?.id ?? null, {
        name,
        slug,
        shortDescription,
        description,
        category,
        sellingPrice,
        originalPrice,
        availabilityStatus: status,
        featured,
        seoTitle,
        seoDescription,
        features: textToLines(featuresText),
        specifications: textToSpecs(specsText),
        images,
        variants,
      });
      if (!res.ok) {
        setErrors(res.errors ?? {});
        setFormError(res.message ?? "Could not save.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      toast.success(product ? "Product saved." : "Product added.");
      router.push("/admin/products");
      router.refresh();
    });
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {formError && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {formError}
        </p>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Basics</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="name">Product name</Label>
            <Input
              id="name"
              value={name}
              aria-invalid={Boolean(errors.name)}
              onChange={(e) => {
                setName(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className="h-10"
            />
            {err("name")}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="slug">URL slug</Label>
            <Input
              id="slug"
              value={slug}
              aria-invalid={Boolean(errors.slug)}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className="h-10 font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">Page address: /products/{slug || "…"}</p>
            {err("slug")}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.slug} value={c.slug}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {err("category")}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="shortDescription">Short description</Label>
            <Input id="shortDescription" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="h-10" />
            <p className="text-xs text-muted-foreground">One line shown under the price and in search results.</p>
            {err("shortDescription")}
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="description">Full description</Label>
            <Textarea id="description" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} />
            {err("description")}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Price and availability</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="sellingPrice">Selling price (Rs.)</Label>
            <Input id="sellingPrice" inputMode="numeric" value={sellingPrice} aria-invalid={Boolean(errors.sellingPrice)} onChange={(e) => setSellingPrice(e.target.value.replace(/\D/g, ""))} className="h-10" />
            {err("sellingPrice")}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="originalPrice">Original price (Rs., optional)</Label>
            <Input id="originalPrice" inputMode="numeric" value={originalPrice} aria-invalid={Boolean(errors.originalPrice)} onChange={(e) => setOriginalPrice(e.target.value.replace(/\D/g, ""))} className="h-10" />
            <p className="text-xs text-muted-foreground">Only fill this for a real discount. It is shown crossed out.</p>
            {err("originalPrice")}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as AvailabilityStatus)}>
              <SelectTrigger id="status" className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">{statuses.find((s) => s.value === status)?.help}</p>
            {err("availabilityStatus")}
          </div>
          <div className="flex items-center gap-3 sm:pt-6">
            <Switch id="featured" checked={featured} onCheckedChange={setFeatured} />
            <Label htmlFor="featured">Feature on the home page</Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Photos and colours</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <ProductImagesField images={images} onChange={setImages} defaultAlt={name} error={errors.images} />
          <ProductVariantsField variants={variants} images={images} onChange={setVariants} error={errors.variants} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="features">Features</Label>
            <Textarea id="features" rows={6} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} placeholder={"Zip closure\nTwo carry handles"} />
            <p className="text-xs text-muted-foreground">One feature per line.</p>
            {err("features")}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="specs">Specifications</Label>
            <Textarea id="specs" rows={6} value={specsText} onChange={(e) => setSpecsText(e.target.value)} placeholder={"Size: 36 in x 5 in\nClosure: Zip"} />
            <p className="text-xs text-muted-foreground">One per line, as “Label: value”. Lines without a colon are ignored.</p>
            {err("specifications")}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Search engines (optional)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="seoTitle">Page title</Label>
            <Input id="seoTitle" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} placeholder={name || "Defaults to the product name"} className="h-10" />
            {err("seoTitle")}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="seoDescription">Page description</Label>
            <Textarea id="seoDescription" rows={2} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} placeholder={shortDescription || "Defaults to the short description"} />
            {err("seoDescription")}
          </div>
        </CardContent>
      </Card>

      <div className="sticky bottom-0 -mx-4 flex justify-end gap-3 border-t bg-white/95 px-4 py-3 backdrop-blur">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/products")} disabled={pending}>
          Cancel
        </Button>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : product ? "Save changes" : "Add product"}
        </Button>
      </div>
    </form>
  );
}
