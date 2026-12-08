"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { placeOrder } from "@/actions/orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/hooks/use-cart";
import { formatPKR } from "@/lib/currency";
import { calculateSubtotal } from "@/lib/order-utils";
import { customerSchema } from "@/lib/validation";

export interface CatalogEntry {
  name: string;
  price: number;
  image: string;
  /** Can be bought right now (in stock). */
  available: boolean;
  variants: Record<string, { label: string; image: string; available: boolean }>;
}
export type Catalog = Record<string, CatalogEntry>;

type FieldName = "fullName" | "phone" | "altPhone" | "city" | "address";
const fields: { name: FieldName; label: string; type: string; auto: string; hint?: string }[] = [
  { name: "fullName", label: "Full name", type: "text", auto: "name" },
  { name: "phone", label: "Mobile number", type: "tel", auto: "tel", hint: "For example 0300 1234567" },
  { name: "altPhone", label: "Alternative phone (optional)", type: "tel", auto: "off" },
  { name: "city", label: "City", type: "text", auto: "address-level2" },
];

export function CheckoutForm({ catalog }: { catalog: Catalog }) {
  const router = useRouter();
  const { items, setQuantity, remove, clear } = useCart();
  const [pending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [formError, setFormError] = useState("");
  const [confirm, setConfirm] = useState<{ url: string; message: string; reference: string } | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  // Only show lines whose product is still in the catalogue.
  const lines = useMemo(
    () =>
      items
        .map((item, index) => ({ item, index, entry: catalog[item.productId] }))
        .filter((l): l is typeof l & { entry: CatalogEntry } => Boolean(l.entry)),
    [items, catalog],
  );
  const subtotal = calculateSubtotal(lines.map((l) => ({ unitPrice: l.entry.price, quantity: l.item.quantity })));

  const validateField = (name: FieldName, value: string) => {
    const shape = customerSchema.shape[name];
    const res = shape.safeParse(value);
    setErrors((e) => ({ ...e, [name]: res.success ? "" : res.error.issues[0]?.message }));
    return res.success;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const val = (n: string) => String(data.get(n) ?? "");
    if (val("website")) return; // honeypot: real people leave this hidden field empty

    const raw = { fullName: val("fullName"), phone: val("phone"), altPhone: val("altPhone"), city: val("city"), address: val("address"), notes: val("notes") };
    const parsed = customerSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setFormError("");

    const orderItems = lines.map((l) => ({ productId: l.item.productId, variantId: l.item.variantId, quantity: l.item.quantity }));
    startTransition(async () => {
      const res = await placeOrder({ customer: raw, items: orderItems });
      if (!res.ok) {
        if (res.errors) setErrors(res.errors);
        setFormError(res.message);
        return;
      }
      setConfirm({ url: res.whatsappUrl, message: res.message, reference: res.reference });
      requestAnimationFrame(() => document.getElementById("confirm")?.scrollIntoView({ block: "start" }));
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(confirm!.message);
      setCopyStatus("Copied. Paste it into a WhatsApp chat with us.");
    } catch {
      setCopyStatus("Copy failed. Use the WhatsApp button instead.");
    }
  };

  if (confirm) {
    return (
      <section id="confirm" className="mx-auto mt-8 max-w-xl rounded-2xl border border-forest/30 bg-forest-tint p-6">
        <h2 className="text-xl font-semibold text-forest-deep">One more step: send your order on WhatsApp</h2>
        <p className="mt-1 text-sm text-mute">
          Order reference: <span className="font-mono font-semibold text-forest-deep">{confirm.reference}</span>
        </p>
        <div role="alert" className="mt-4 rounded-xl border-2 border-amber-500 bg-amber-50 p-4 text-sm text-amber-950">
          <h3 className="font-bold">⚠️ DELIVERY CHARGE NOT INCLUDED</h3>
          <p className="mt-2">Your order has been received successfully. We will contact you on WhatsApp to confirm delivery charges, final payable amount, and delivery details.</p>
        </div>
        <p className="mt-3 text-mute">
          Your order is not confirmed until you send the prepared message. After you send it, we check availability and reply to confirm before dispatch. Pay cash when it arrives.
        </p>
        <Button
          asChild
          className="mt-5 h-14 w-full rounded-full text-base"
        >
          <a
            href={confirm.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setTimeout(() => {
                clear();
                router.push(`/order-received?ref=${confirm.reference}`);
              }, 600);
            }}
          >
            Send order on WhatsApp
          </a>
        </Button>
        <Button type="button" variant="outline" onClick={copy} className="mt-3 h-12 w-full rounded-full border-forest text-base text-forest">
          Copy order message
        </Button>
        <p role="status" className="mt-2 min-h-5 text-sm text-forest">
          {copyStatus}
        </p>
        <button type="button" onClick={() => setConfirm(null)} className="mt-2 text-sm underline">
          Edit details
        </button>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mt-8 rounded-2xl bg-forest-tint p-8 text-center">
        <p className="text-lg font-medium">Your cart is empty.</p>
        <Button asChild className="mt-4 h-12 rounded-full px-6 text-base">
          <Link href="/shop">Browse products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-5">
      <aside className="lg:order-2 lg:col-span-2" aria-label="Order summary">
        <div className="rounded-2xl border border-black/10 p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Your order</h2>
          <ul className="mt-4 divide-y divide-black/10">
            {lines.map(({ item, index, entry }) => {
              const v = item.variantId ? entry.variants[item.variantId] : undefined;
              const blocked = !entry.available || (v && !v.available);
              return (
                <li key={`${item.productId}-${item.variantId ?? ""}`} className="flex gap-3 py-3">
                  <Image src={v?.image ?? entry.image} alt="" width={56} height={56} className="size-14 rounded-lg object-cover" />
                  <div className="flex-1 text-sm">
                    <p className="font-medium">{entry.name}</p>
                    {v && <p className="text-mute">{v.label}</p>}
                    {blocked && <p className="text-red-700">Currently unavailable. Please remove it.</p>}
                    <div className="mt-2 flex items-center gap-2">
                      <button type="button" aria-label={`Decrease quantity of ${entry.name}`} onClick={() => setQuantity(index, item.quantity - 1)} className="size-9 rounded-full ring-1 ring-black/20">
                        −
                      </button>
                      <span className="w-6 text-center" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button type="button" aria-label={`Increase quantity of ${entry.name}`} onClick={() => setQuantity(index, item.quantity + 1)} className="size-9 rounded-full ring-1 ring-black/20">
                        +
                      </button>
                      <button type="button" onClick={() => remove(index)} className="ml-2 text-mute underline">
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-medium">{formatPKR(entry.price * item.quantity)}</p>
                </li>
              );
            })}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Subtotal</dt>
              <dd>{formatPKR(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">Delivery</dt>
              <dd>Pending confirmation</dd>
            </div>
            <div className="flex justify-between border-t border-black/10 pt-3 text-lg font-semibold">
              <dt>Product subtotal</dt>
              <dd className="text-forest">{formatPKR(subtotal)}</dd>
            </div>
          </dl>
          <div role="alert" className="mt-4 rounded-xl border-2 border-amber-500 bg-amber-50 p-4 text-sm text-amber-950">
            <h3 className="font-bold">⚠️ IMPORTANT — DELIVERY CHARGES</h3>
            <p className="mt-2">Delivery charges are not included in the amount shown above. Your delivery charge will be confirmed with you on WhatsApp after you place your order.</p>
            <p className="mt-2 font-semibold">Please make sure your WhatsApp number is correct.</p>
          </div>
          <p className="mt-3 text-sm text-mute">Payment method: cash on delivery. Final payable amount will be confirmed with you.</p>
        </div>
      </aside>

      <form onSubmit={onSubmit} noValidate className="space-y-5 lg:col-span-3">
        <h2 className="text-lg font-semibold">Delivery details</h2>
        {fields.map((f) => (
          <div key={f.name}>
            <Label htmlFor={f.name} className="text-sm font-medium">
              {f.label}
            </Label>
            <Input
              id={f.name}
              name={f.name}
              type={f.type}
              autoComplete={f.auto}
              aria-invalid={Boolean(errors[f.name])}
              aria-describedby={`${f.name}-err`}
              onBlur={(e) => validateField(f.name, e.target.value)}
              className="mt-1 h-12 rounded-xl bg-white px-4 text-base"
            />
            {f.hint && <p className="mt-1 text-xs text-mute">{f.hint}</p>}
            <p id={`${f.name}-err`} hidden={!errors[f.name]} className="mt-1 text-sm text-red-700">
              {errors[f.name]}
            </p>
          </div>
        ))}
        <div>
          <Label htmlFor="address" className="text-sm font-medium">
            Complete delivery address
          </Label>
          <Textarea
            id="address"
            name="address"
            rows={3}
            autoComplete="street-address"
            aria-invalid={Boolean(errors.address)}
            aria-describedby="address-err"
            onBlur={(e) => validateField("address", e.target.value)}
            className="mt-1 rounded-xl bg-white px-4 py-3 text-base"
          />
          <p id="address-err" hidden={!errors.address} className="mt-1 text-sm text-red-700">
            {errors.address}
          </p>
        </div>
        <div>
          <Label htmlFor="notes" className="text-sm font-medium">
            Order notes (optional)
          </Label>
          <Textarea id="notes" name="notes" rows={2} className="mt-1 rounded-xl bg-white px-4 py-3 text-base" />
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {(formError || errors.items) && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
            {formError || errors.items}
          </p>
        )}
        <Button type="submit" disabled={pending} className="h-14 w-full rounded-full text-base">
          {pending ? "Preparing your order…" : "Review and send order"}
        </Button>
        <p className="text-xs text-mute">No account needed. Your details are used only to process this order.</p>
      </form>
    </div>
  );
}
