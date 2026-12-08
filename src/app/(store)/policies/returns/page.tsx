import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/policy-layout";

export const metadata: Metadata = {
  title: "Return and refund policy",
  description: "When you can return an order and how to ask.",
  alternates: { canonical: "/policies/returns" },
};

export default function ReturnsPolicyPage() {
  return (
    <PolicyLayout title="Return and refund policy">
        <h2>When you can ask for a return</h2>
        <p>You can ask for a return within 7 days of delivery if your order arrives:</p>
        <ul>
          <li>wrong, such as a different product from the one you ordered,</li>
          <li>different from what you ordered, including a different colour, or</li>
          <li>incomplete, with parts or items missing.</li>
        </ul>

        <h2>What is not covered</h2>
        <p>We do not accept returns for a change of mind, or because a colour looks slightly different on your screen than in person.</p>

        <h2>How to ask</h2>
        <ul>
          <li>Message us on WhatsApp within 7 days of delivery.</li>
          <li>Include your name, phone number and the products you ordered.</li>
          <li>Send clear photos of the item and its packaging.</li>
        </ul>
        <p>Please keep the item unused and in its packaging until we reply.</p>

        <h2>What happens next</h2>
        <p>We review your request. If it is approved, we arrange a replacement or a refund and tell you the steps and timing for your order. For cash-on-delivery orders, we agree the refund method with you.</p>

        <h2>Cancelling before dispatch</h2>
        <p>You can ask us to cancel an order any time before it is dispatched. Message us on WhatsApp as soon as you can.</p>
    </PolicyLayout>
  );
}
