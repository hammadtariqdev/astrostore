import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "About us",
  description: "Why we started and how we choose and sell products.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["We choose products slowly", "We list a product only once we are happy to stand behind how we describe it."],
  ["We keep pricing clear", "You see the price and delivery charge before you send your order, and you pay cash when it arrives."],
  ["We confirm every order", "Each order request is checked with you on WhatsApp before dispatch. Our supply partners prepare and ship the order."],
  ["We are small and growing", "We are a new business and we would rather be honest about that. Tell us when something could be better."],
];

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-5xl font-medium tracking-tight text-forest-deep">Useful things, chosen with care.</h1>
      <div className="mt-6 space-y-4 text-lg text-mute">
        <p>{config.brand} is a new online store for people in Pakistan who want practical products without sorting through endless listings.</p>
        <p>We pick a small number of everyday items, describe them honestly, and show clear prices. When you order, we contact you ourselves to confirm the details before anything ships.</p>
      </div>
      <h2 className="mt-12 font-display text-3xl font-medium tracking-tight text-forest-deep md:text-4xl">How we work</h2>
      <dl className="mt-6 space-y-6">
        {principles.map(([t, d]) => (
          <div key={t} className="border-l-2 border-gold pl-4">
            <dt className="font-medium">{t}</dt>
            <dd className="mt-1 text-mute">{d}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-12 flex flex-wrap gap-3">
        <Button asChild className="h-12 rounded-full px-7 text-base">
          <Link href="/shop">Shop now</Link>
        </Button>
        <Button asChild variant="outline" className="h-12 rounded-full border-forest px-7 text-base text-forest hover:bg-forest-tint">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </article>
  );
}
