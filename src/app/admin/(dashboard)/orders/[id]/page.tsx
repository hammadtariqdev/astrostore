import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { OrderDeliveryFee } from "@/components/admin/order-delivery-fee";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrderWithItems } from "@/db/queries";
import { requireAdmin } from "@/lib/auth";
import { formatPKR } from "@/lib/currency";
import { formatDateTime, toWhatsAppNumber } from "@/lib/format";

export const metadata: Metadata = { title: "Order" };

export default async function AdminOrderPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const data = await getOrderWithItems(id);
  if (!data) notFound();
  const { order: o, items } = data;

  const greeting = `Hello ${o.fullName}, this is about your order ${o.reference}.`;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/orders" className="text-sm text-muted-foreground hover:underline">
            ← All orders
          </Link>
          <h1 className="font-display text-3xl font-medium text-forest-deep">
            Order <span className="font-mono">{o.reference}</span>
          </h1>
          <p className="text-sm text-muted-foreground">Placed {formatDateTime(o.createdAt)}</p>
        </div>
        <OrderStatusSelect orderId={o.id} status={o.status} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Customer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="font-medium">{o.fullName}</p>
            <p>
              Phone: <a className="underline" href={`tel:${o.phone}`}>{o.phone}</a>
            </p>
            {o.altPhone && <p>Alt phone: <a className="underline" href={`tel:${o.altPhone}`}>{o.altPhone}</a></p>}
            <p>City: {o.city}</p>
            <p className="whitespace-pre-line">Address: {o.address}</p>
            {o.notes && <p className="whitespace-pre-line">Notes: {o.notes}</p>}
            <Button asChild size="sm" className="mt-2">
              <a href={`https://wa.me/${toWhatsAppNumber(o.phone)}?text=${encodeURIComponent(greeting)}`} target="_blank" rel="noopener noreferrer">
                Message on WhatsApp
              </a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Items</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y text-sm">
              {items.map((i) => (
                <li key={i.id} className="flex justify-between gap-4 py-2">
                  <span>
                    {i.name}
                    {i.variant && <span className="text-muted-foreground"> ({i.variant})</span>} × {i.quantity}
                  </span>
                  <span className="font-medium">{formatPKR(i.unitPrice * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-1 border-t pt-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd>{formatPKR(o.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Delivery</dt>
                <dd>{o.deliveryFee === null ? "Pending" : o.deliveryFee === 0 ? "Free" : formatPKR(o.deliveryFee)}</dd>
              </div>
              <div className="flex justify-between text-base font-semibold">
                <dt>Final total</dt>
                <dd>{o.total === null ? "Not yet confirmed" : formatPKR(o.total)}</dd>
              </div>
            </dl>
            <OrderDeliveryFee orderId={o.id} deliveryFee={o.deliveryFee} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
