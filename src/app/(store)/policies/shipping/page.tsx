import type { Metadata } from "next";
import { PolicyLayout } from "@/components/layout/policy-layout";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Shipping policy",
  description: "How orders are confirmed, delivered and paid for.",
  alternates: { canonical: "/policies/shipping" },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout title="Shipping policy">
        <h2>How an order is processed</h2>
        <p>When you place an order on this website, you submit an order request through WhatsApp. It is not confirmed until we reply. We check that the product and colour are available and confirm your delivery details with you. We dispatch only after that confirmation.</p>

        <h2>Delivery areas</h2>
        <p>We deliver through courier partners to addresses they serve. If we cannot deliver to your area, we will tell you when we contact you to confirm the order.</p>

        <h2>Delivery time</h2>
        <p>{config.deliveryEstimate ? <>Estimated delivery time is {config.deliveryEstimate} after your order is confirmed and dispatched. </> : <>We share the estimated delivery time when we confirm your order. </>}Actual times depend on the courier and your location, and delays can happen.</p>

        <h2>Delivery charges</h2>
        <p>Delivery charges are not included in the product subtotal shown at checkout. We contact you on WhatsApp after you place your order to confirm the delivery charge, final payable amount, and delivery details. Delivery is not assumed to be free.</p>

        <h2>Payment</h2>
        <p>Payment is cash on delivery. You pay the courier when the order arrives. Online payment is not available at this time.</p>

        <h2>When your order arrives</h2>
        <ul>
          <li>Keep your phone on. The courier will call the number you gave us.</li>
          <li>Check that the parcel is intact and that the product matches your order.</li>
          <li>If the courier cannot reach you, the order may be returned to us. We will contact you to arrange another attempt.</li>
        </ul>

        <h2>Tracking</h2>
        <p>When the courier provides tracking details, we share them with you on WhatsApp.</p>
    </PolicyLayout>
  );
}
