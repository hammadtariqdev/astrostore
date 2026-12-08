import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { config } from "@/lib/config";

export const metadata: Metadata = { title: "Order instructions", robots: { index: false, follow: false } };

export default async function OrderReceivedPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  const reference = ref && /^[A-Z0-9]{6}$/.test(ref) ? ref : undefined;
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-display text-4xl font-medium tracking-tight text-forest-deep">Order received</h1>
      {reference && (
        <p className="mt-3 text-sm text-mute">
          Order reference: <span className="font-mono font-semibold text-forest-deep">{reference}</span>
        </p>
      )}
      <div role="status" className="mt-5 rounded-2xl border-2 border-amber-500 bg-amber-50 p-5 text-amber-950">
        <h2 className="text-lg font-bold">⚠️ DELIVERY CHARGE NOT INCLUDED</h2>
        <p className="mt-2">Your order has been received successfully.</p>
        <p className="mt-3">We will contact you on WhatsApp to confirm:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Delivery charges</li>
          <li>Final payable amount</li>
          <li>Delivery details</li>
        </ul>
      </div>
      <p className="mt-4 text-mute">
        Your order still needs confirmation. Send the prepared order message in WhatsApp if you have not already. The delivery charge and final amount are not calculated or confirmed yet.
      </p>
      <ol className="mt-6 list-decimal space-y-3 pl-5">
        <li>Send the prepared order message in WhatsApp.</li>
        <li>We check availability and contact you to confirm the order and delivery charge.</li>
        <li>After confirmation we dispatch your order. You pay cash when it arrives.</li>
      </ol>
      <p className="mt-6 text-sm text-mute">
        If WhatsApp did not open, message us
        {config.whatsapp && (
          <>
            {" "}
            at{" "}
            <a className="underline" href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </>
        )}{" "}
        with the products you want and your delivery details.
      </p>
      <Button asChild variant="outline" className="mt-8 h-12 rounded-full border-forest px-6 text-base text-forest">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
