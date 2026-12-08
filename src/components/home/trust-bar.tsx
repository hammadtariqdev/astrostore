import { Banknote, MessageSquareText, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

const items: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Banknote, title: "Cash on delivery", text: "Pay when your order arrives." },
  { icon: ShieldCheck, title: "Order checked first", text: "We confirm availability with you before dispatch." },
  { icon: MessageSquareText, title: "Support on WhatsApp", text: "Message us with any question about your order." },
  { icon: Truck, title: "Clear delivery info", text: "Charges are shown before you submit." },
];

export function TrustBar() {
  return (
    <section className="border-b border-black/10">
      <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3">
            <span className="mt-0.5 text-forest">
              <Icon className="size-7" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="font-medium text-forest-deep">{title}</p>
              <p className="mt-1 text-sm text-mute">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
