import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { CartLink } from "@/components/layout/cart-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { mainNav } from "@/data/navigation";
import { config } from "@/lib/config";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center" aria-label={`${config.brand} home`}>
          <Image src="/brand/logo-wordmark.png" alt={config.brand} width={425} height={180} priority className="h-10 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden gap-6 md:flex">
          {mainNav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm text-ink hover:text-forest">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link href="/shop#search" aria-label="Search products" className="grid size-11 place-items-center rounded-full hover:bg-forest-tint">
            <Search className="size-5" aria-hidden="true" />
          </Link>
          <CartLink />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
