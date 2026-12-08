"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { compressToWebp } from "@/lib/image-compress";
import type { ProductImage } from "@/types/product";

interface Props {
  images: ProductImage[];
  onChange: (images: ProductImage[]) => void;
  /** Used as the starting alt text for new photos. */
  defaultAlt: string;
  error?: string;
}

const MAX_IMAGES = 12;

export function ProductImagesField({ images, onChange, defaultAlt, error }: Props) {
  const [uploading, setUploading] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    const room = MAX_IMAGES - images.length;
    const picked = Array.from(files).slice(0, room);
    if (files.length > room) toast.error(`You can add up to ${MAX_IMAGES} photos per product.`);

    setUploading(picked.length);
    const added: ProductImage[] = [];
    for (const file of picked) {
      try {
        const small = await compressToWebp(file);
        const body = new FormData();
        body.append("file", small);
        const res = await fetch("/api/admin/upload", { method: "POST", body });
        const json = (await res.json()) as { src?: string; error?: string };
        if (!res.ok || !json.src) throw new Error(json.error ?? "Upload failed.");
        added.push({ src: json.src, alt: defaultAlt });
      } catch (err) {
        toast.error(`${file.name}: ${err instanceof Error ? err.message : "upload failed"}`);
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (added.length) onChange([...images, ...added]);
    if (inputRef.current) inputRef.current.value = "";
  }

  const move = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const next = [...images];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <Label>Photos</Label>
          <p className="text-xs text-muted-foreground">The first photo is the main one. Photos are resized to WebP before upload.</p>
        </div>
        <Button type="button" variant="outline" size="sm" disabled={uploading > 0 || images.length >= MAX_IMAGES} onClick={() => inputRef.current?.click()}>
          <Upload data-icon="inline-start" />
          {uploading > 0 ? `Uploading ${uploading}…` : "Add photos"}
        </Button>
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(e) => upload(e.target.files)} />
      </div>

      {images.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">No photos yet.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {images.map((img, i) => (
            <li key={img.src} className="flex gap-3 rounded-lg border bg-white p-2">
              <Image src={img.src} alt="" width={96} height={96} className="size-24 shrink-0 rounded-md object-cover" />
              <div className="min-w-0 flex-1 space-y-2">
                <Input
                  value={img.alt}
                  aria-label={`Description of photo ${i + 1}`}
                  placeholder="Describe this photo (for screen readers)"
                  onChange={(e) => onChange(images.map((m, n) => (n === i ? { ...m, alt: e.target.value } : m)))}
                  className="h-8 text-sm"
                />
                <div className="flex items-center gap-1">
                  <Button type="button" variant="ghost" size="icon-sm" aria-label="Move earlier" disabled={i === 0} onClick={() => move(i, i - 1)}>
                    <ArrowLeft />
                  </Button>
                  <Button type="button" variant="ghost" size="icon-sm" aria-label="Move later" disabled={i === images.length - 1} onClick={() => move(i, i + 1)}>
                    <ArrowRight />
                  </Button>
                  {i === 0 && <span className="ml-1 text-xs text-muted-foreground">Main photo</span>}
                  <Button type="button" variant="ghost" size="icon-sm" aria-label="Remove photo" className="ml-auto text-destructive" onClick={() => onChange(images.filter((_, n) => n !== i))}>
                    <Trash2 />
                  </Button>
                </div>
              </div>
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
