import Link from "next/link";
import { Button } from "@/components/ui/button";
import { config } from "@/lib/config";

export function WhatsAppCta() {
  const external = Boolean(config.whatsapp);
  const href = external ? `https://wa.me/${config.whatsapp}` : "/contact";
  return (
    <section className="mx-auto mt-16 max-w-6xl px-4">
      <div className="rounded-[2rem] bg-forest bg-[url('/brand/pattern.svg')] px-6 py-10 text-ivory md:px-12">
        <h2 className="font-display text-3xl font-medium">Questions before you order?</h2>
        <p className="mt-2 max-w-lg text-ivory/85">Message us on WhatsApp and we will help you choose.</p>
        <Button asChild className="mt-6 h-12 rounded-full bg-white px-7 text-base text-forest-deep hover:bg-ivory">
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          ) : (
            <Link href={href}>Chat on WhatsApp</Link>
          )}
        </Button>
      </div>
    </section>
  );
}
