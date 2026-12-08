import Link from "next/link";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/policy-layout";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "The terms that apply when you order from this store.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPolicyPage() {
  return (
    <PolicyLayout title="Terms and conditions">
        <p>By placing an order on this website you agree to these terms. {config.brand} is an online store selling products to customers in Pakistan.</p>

        <h2>Orders</h2>
        <p>An order on this website is a request to buy. It becomes a confirmed order only when we confirm it with you. We may decline or cancel an order, for example if a product or colour is unavailable, if a price is listed in error, or if we cannot verify your details. If we cancel, we will tell you.</p>

        <h2>Prices and payment</h2>
        <p>Prices are in Pakistani Rupees (PKR). The amount shown at checkout is the product subtotal and does not include delivery. We confirm the delivery charge and final payable amount with you on WhatsApp. Payment is cash on delivery.</p>

        <h2>Products and photos</h2>
        <p>We describe and photograph products as accurately as we can. Colours can look slightly different on different screens. Product details such as size are listed where we have confirmed them.</p>

        <h2>Delivery and returns</h2>
        <p>Delivery is covered by our <Link href="/policies/shipping">shipping policy</Link>, and returns and refunds by our <Link href="/policies/returns">return and refund policy</Link>.</p>

        <h2>Your information</h2>
        <p>We handle your information as described in our <Link href="/policies/privacy">privacy policy</Link>. Please give accurate delivery details, since we cannot deliver to incorrect addresses or unreachable numbers.</p>

        <h2>Liability</h2>
        <p>We are responsible for the products we sell to the extent the law requires. We are not responsible for delays caused by couriers or events outside our control, or for losses that were not a foreseeable result of an order.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of Pakistan.</p>

        <h2>Changes</h2>
        <p>We may update these terms. The terms in force when you place an order apply to that order.</p>
    </PolicyLayout>
  );
}
