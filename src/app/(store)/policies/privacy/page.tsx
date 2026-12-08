import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/policy-layout";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What personal information we collect and how we use it.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy policy">
        <p>{config.brand} is a small online store. This policy explains what we collect when you order from us and what we do with it.</p>

        <h2>What we collect</h2>
        <ul>
          <li>Your name, mobile number, optional alternative phone number, city, delivery address and any order notes you enter at checkout.</li>
          <li>The products, colours and quantities you order.</li>
          <li>Messages you send us on WhatsApp, or by email or the contact form.</li>
        </ul>
        <p>We do not ask you to create an account, and we do not collect payment card details.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To confirm, fulfil and deliver your order.</li>
          <li>To contact you about your order, returns and support requests.</li>
          <li>To keep records of orders and handle problems.</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>We share your name, phone number, address and order details with the suppliers and courier partners who prepare and deliver your order. They need it to deliver to you. We do not sell your information.</p>

        <h2>WhatsApp</h2>
        <p>Orders are sent through WhatsApp. WhatsApp&apos;s own terms and privacy policy apply to messages you send there.</p>

        <h2>Cookies and browser storage</h2>
        <p>Your cart is stored in your browser on your device so it is still there if you leave and return. It is cleared after you send an order.</p>

        <h2>How long we keep it</h2>
        <p>We keep order records for as long as needed to handle deliveries, returns and support, and to meet our legal and accounting needs.</p>

        <h2>Your choices</h2>
        <p>You can ask us to correct your information, or to delete it where we are not required to keep it. Contact us using the details below.</p>

        <h2>Changes</h2>
        <p>We may update this policy. The date at the top shows when it last changed.</p>
    </PolicyLayout>
  );
}
