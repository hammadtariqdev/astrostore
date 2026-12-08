import { config } from "@/lib/config";
import { cn } from "@/lib/utils";

interface Props {
  message?: string;
  /** Lift above a sticky bottom bar on mobile. */
  lift?: boolean;
}

export function WhatsAppFloat({ message = `Hello ${config.brand}, I have a question.`, lift = false }: Props) {
  if (!config.whatsapp) return null;
  const href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={cn("group fixed right-4 z-40 flex items-center gap-3 md:right-6", lift ? "bottom-24 md:bottom-6" : "bottom-5 md:bottom-6")}
    >
      <span className="pointer-events-none hidden rounded-full bg-forest-deep px-4 py-2 text-sm text-ivory opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        Chat on WhatsApp
      </span>
      <span className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 ring-4 ring-white/80 transition group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
          <path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" />
          <path
            fill="#25D366"
            d="M8.6 7.6c-.3.3-.6.8-.5 1.5.3 2.3 2.8 5.3 5.8 6.4.7.3 1.3 0 1.8-.4l.5-.6c.2-.2.2-.5 0-.7l-1.4-1c-.2-.2-.5-.1-.7.1l-.5.5c-1.2-.4-2.4-1.6-3-2.9l.5-.5c.2-.2.2-.5.1-.7l-.9-1.5c-.2-.3-.5-.3-.7-.1z"
          />
        </svg>
      </span>
    </a>
  );
}
