import Link from "next/link";
import { config } from "@/lib/config";

interface Props {
  title: string;
  updated?: string;
  children: React.ReactNode;
}

export function PolicyLayout({ title, updated = "28 November 2026", children }: Props) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-medium tracking-tight text-forest-deep">{title}</h1>
      <p className="mt-2 text-sm text-mute">Last updated {updated}</p>
      <div className="mt-6 text-ink [&_a]:underline [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-forest-deep [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <p className="mt-12 border-t border-black/10 pt-6 text-sm text-mute">
        Questions about this policy?{" "}
        {config.whatsapp && (
          <>
            Message us on{" "}
            <a className="underline" href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </>
        )}
        {config.whatsapp && config.email && " or "}
        {config.email && (
          <>
            email{" "}
            <a className="underline" href={`mailto:${config.email}`}>
              {config.email}
            </a>
          </>
        )}
        {!config.whatsapp && !config.email && (
          <>
            use the{" "}
            <Link className="underline" href="/contact">
              contact page
            </Link>
          </>
        )}
        .
      </p>
    </article>
  );
}
