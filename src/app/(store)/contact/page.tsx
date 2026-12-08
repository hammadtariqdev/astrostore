import type { Metadata } from "next";
import { ContactForm } from "@/components/layout/contact-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch about an order, a product or a return.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  ["How do I order?", "Add a product to your cart, fill in your delivery details at checkout, and send the prepared message on WhatsApp. We reply to confirm your order. You do not need an account."],
  ["How do I pay?", "Cash on delivery. You pay the courier when your order arrives."],
  ["How long does delivery take?", "We share the estimated delivery time when we confirm your order. It depends on the courier and your location."],
  ["Can I return something?", "Yes, within 7 days of delivery if your order arrives wrong, different or incomplete. See our return and refund policy for the steps."],
  ["Can I cancel my order?", "Yes, any time before it is dispatched. Message us on WhatsApp as soon as you can."],
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="font-display text-5xl font-medium tracking-tight text-forest-deep">Contact us</h1>
      <p className="mt-3 max-w-xl text-mute">Questions about a product or an order? Message us and we will reply as soon as we can.</p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div>
          <ul className="space-y-4">
            {config.whatsapp && (
              <li>
                <p className="font-medium">WhatsApp</p>
                <a className="text-forest underline" href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  Chat with us on WhatsApp
                </a>
              </li>
            )}
            {config.email && (
              <li>
                <p className="font-medium">Email</p>
                <a className="text-forest underline" href={`mailto:${config.email}`}>
                  {config.email}
                </a>
              </li>
            )}
            <li>
              <p className="font-medium">Order and return support</p>
              <p className="text-mute">Include your name, phone number and the product when you message us.</p>
            </li>
          </ul>
          <h2 className="mt-10 text-xl font-semibold text-forest-deep">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-4 space-y-3 border-0">
            {faqs.map(([q, a], i) => (
              <AccordionItem key={q} value={`faq-${i}`} className="rounded-xl border border-black/10 px-4">
                <AccordionTrigger className="text-base font-medium hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="text-mute">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
