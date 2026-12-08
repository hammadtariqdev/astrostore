import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { listOrders } from "@/db/queries";
import { ORDER_STATUSES, type OrderStatus } from "@/db/schema";
import { requireAdmin } from "@/lib/auth";
import { formatPKR } from "@/lib/currency";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Orders" };

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const active = ORDER_STATUSES.find((s) => s === status) as OrderStatus | undefined;
  const orders = await listOrders(active);

  const tabs: { href: string; label: string; on: boolean }[] = [
    { href: "/admin/orders", label: "All", on: !active },
    ...ORDER_STATUSES.map((s) => ({ href: `/admin/orders?status=${s}`, label: s[0].toUpperCase() + s.slice(1), on: active === s })),
  ];

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-medium text-forest-deep">Orders</h1>
      <nav aria-label="Filter by status" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} aria-current={t.on ? "page" : undefined} className={cn("rounded-full border bg-white px-3 py-1 text-sm hover:bg-muted", t.on && "border-forest bg-forest-tint font-medium text-forest-deep")}>
            {t.label}
          </Link>
        ))}
      </nav>

      {orders.length === 0 ? (
        <p className="rounded-xl border bg-white p-8 text-center text-muted-foreground">No orders here yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ref</TableHead>
                <TableHead>Placed</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell>
                    <Link href={`/admin/orders/${o.id}`} className="font-mono font-medium hover:underline">
                      {o.reference}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDateTime(o.createdAt)}</TableCell>
                  <TableCell>
                    {o.fullName}
                    <p className="text-xs text-muted-foreground">{o.phone}</p>
                  </TableCell>
                  <TableCell>{o.city}</TableCell>
                  <TableCell className="font-medium">{o.total === null ? "Pending" : formatPKR(o.total)}</TableCell>
                  <TableCell>
                    <Badge variant={o.status === "new" ? "default" : o.status === "cancelled" ? "destructive" : "secondary"}>{o.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
