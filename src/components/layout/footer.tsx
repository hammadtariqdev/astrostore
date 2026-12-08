import Image from "next/image";
import Link from "next/link";
import { mainNav, policyNav } from "@/data/navigation";
import { config } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-20 bg-forest-deep bg-[url('/brand/pattern.svg')] text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <Image src="/brand/logo-dark.png" alt={config.brand} width={551} height={200} className="h-auto w-60 rounded-xl" />
          <p className="mt-2 max-w-xs text-sm text-ivory/80">
            Shop smarter. Live better. Practical, carefully selected products for everyday life in Pakistan.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-medium">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link className="hover:text-white" href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Policies">
          <p className="font-medium">Policies</p>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            {policyNav.map((n) => (
              <li key={n.href}>
                <Link className="hover:text-white" href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-white/10 px-4 py-4 text-center text-xs text-ivory/60">
        © {new Date().getFullYear()} {config.brand}
      </p>
    </footer>
  );
}
