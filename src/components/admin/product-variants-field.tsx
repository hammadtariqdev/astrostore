"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { slugify } from "@/lib/product-utils";
import type { ProductImage, ProductVariant } from "@/types/product";

interface Props {
  variants: ProductVariant[];
  images: ProductImage[];
  onChange: (variants: ProductVariant[]) => void;
  error?: string;
}

const selectClass = "h-8 w-full rounded-lg border border-input bg-white px-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export function ProductVariantsField({ variants, images, onChange, error }: Props) {
  const update = (i: number, patch: Partial<ProductVariant>) => onChange(variants.map((v, n) => (n === i ? { ...v, ...patch } : v)));

  const add = () => {
    let id = "option";
    let n = 1;
    while (variants.some((v) => v.id === id)) id = `option-${++n}`;
    onChange([...variants, { id, label: "", colorHex: "#444444", available: true }]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <Label>Colours</Label>
          <p className="text-xs text-muted-foreground">Optional. Customers pick one before ordering. Link a photo so it shows when that colour is chosen.</p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={add}>
          <Plus data-icon="inline-start" />
          Add colour
        </Button>
      </div>

      {variants.length > 0 && (
        <ul className="space-y-2">
          {variants.map((v, i) => (
            <li key={i} className="grid items-end gap-3 rounded-lg border bg-white p-3 sm:grid-cols-[1fr_auto_1fr_auto_auto]">
              <div className="space-y-1">
                <Label htmlFor={`v-label-${i}`} className="text-xs">
                  Name
                </Label>
                <Input
                  id={`v-label-${i}`}
                  value={v.label}
                  placeholder="e.g. Wine red"
                  onChange={(e) => {
                    const label = e.target.value;
                    // Keep the id in step with the name until it clashes with another colour.
                    const nextId = slugify(label) || v.id;
                    update(i, { label, id: variants.some((o, n) => n !== i && o.id === nextId) ? v.id : nextId });
                  }}
                  className="h-8"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor={`v-color-${i}`} className="text-xs">
                  Swatch
                </Label>
                <input
                  id={`v-color-${i}`}
                  type="color"
                  value={v.colorHex ?? "#444444"}
                  onChange={(e) => update(i, { colorHex: e.target.value })}
                  className="h-8 w-12 cursor-pointer rounded-md border border-input bg-white p-0.5"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor={`v-image-${i}`} className="text-xs">
                  Photo
                </Label>
                <select id={`v-image-${i}`} value={v.imageSrc ?? ""} onChange={(e) => update(i, { imageSrc: e.target.value || undefined })} className={selectClass}>
                  <option value="">None</option>
                  {images.map((img, n) => (
                    <option key={img.src} value={img.src}>
                      Photo {n + 1}
                      {img.alt ? `: ${img.alt.slice(0, 28)}` : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 pb-1">
                <Switch id={`v-avail-${i}`} checked={v.available} onCheckedChange={(on) => update(i, { available: on })} />
                <Label htmlFor={`v-avail-${i}`} className="text-xs">
                  Available
                </Label>
              </div>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove colour ${v.label || i + 1}`} className="text-destructive" onClick={() => onChange(variants.filter((_, n) => n !== i))}>
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
