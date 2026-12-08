"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import type { ProductImage } from "@/types/product";

interface Props {
  images: ProductImage[];
  /** Image `src` to show (driven by the colour picker). */
  selectedSrc?: string;
}

/** Swipeable gallery with thumbnails and a tap-to-enlarge view. */
export function ProductGallery({ images, selectedSrc }: Props) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const x0 = useRef(0);
  const go = (n: number) => setI((n + images.length) % images.length);

  // Follow the colour picker (adjusting state during render, as React recommends, instead of in an effect).
  const [prevSrc, setPrevSrc] = useState(selectedSrc);
  if (selectedSrc !== prevSrc) {
    setPrevSrc(selectedSrc);
    const n = images.findIndex((m) => m.src === selectedSrc);
    if (n >= 0) setI(n);
  }

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") setI((n) => (n + 1) % images.length);
      if (e.key === "ArrowLeft") setI((n) => (n - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom, images.length]);

  if (images.length === 0) return <div className="aspect-square rounded-3xl bg-ivory ring-1 ring-black/10" />;
  const cur = images[i] ?? images[0];

  return (
    <div>
      <div
        className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-black/10"
        onTouchStart={(e) => (x0.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - x0.current;
          if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
        }}
      >
        <button type="button" onClick={() => setZoom(true)} className="block w-full cursor-zoom-in" aria-label="Enlarge photo">
          <Image src={cur.src} alt={cur.alt} width={1080} height={1080} sizes="(min-width: 768px) 45vw, 92vw" priority className="aspect-square w-full object-cover" />
        </button>
        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-forest-deep/80 px-3 py-1 text-xs text-ivory">
            {i + 1} / {images.length}
          </span>
        )}
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto p-1" aria-label="Product photos">
          {images.map((m, n) => (
            <li key={m.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show photo ${n + 1}`}
                aria-current={n === i}
                className="block size-16 overflow-hidden rounded-xl ring-1 ring-black/10 aria-[current=true]:ring-2 aria-[current=true]:ring-forest"
              >
                <Image src={m.src} alt="" width={128} height={128} className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {zoom && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-label="Enlarged photo" onClick={() => setZoom(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- full-size zoom view, no optimisation wanted */}
          <img src={cur.src} alt={cur.alt} className="max-h-full max-w-full rounded-xl object-contain" />
          <button type="button" aria-label="Close" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/90">
            <X className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
