import Link from "next/link";
import { getDashboardCounts, listOrders } from "@/db/queries";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { formatPKR } from "@/lib/currency";
import { formatDateTime } from "@/lib/format";

export default async function AdminOverviewPage() {
  await requireAdmin();
  const [counts, recent] = await Promise.all([getDashboardCounts(), listOrders()]);
  const stats = [
    { label: "New orders", value: counts.newOrders, href: "/admin/orders" },
    { label: "All orders", value: counts.orders, href: "/admin/orders" },
    { label: "Live products", value: counts.live, href: "/admin/products" },
    { label: "All products", value: counts.products, href: "/admin/products" },
  ];
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-medium text-forest-deep">Overview</h1>
        <Button asChild>
          <Link href="/admin/products/new">Add product</Link>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="transition hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-sm font-normal text-muted-foreground">{s.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold text-forest-deep">{s.value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Latest orders</CardTitle>
        </CardHeader>
        <CardContent>
          {recent.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders yet. They will appear here when customers check out.</p>
          ) : (
            <ul className="divide-y">
              {recent.slice(0, 5).map((o) => (
                <li key={o.id}>
                  <Link href={`/admin/orders/${o.id}`} className="flex items-center justify-between gap-4 py-3 text-sm hover:bg-muted/50">
                    <span>
                      <span className="font-mono font-medium">{o.reference}</span> · {o.fullName}, {o.city}
                      <span className="block text-xs text-muted-foreground">{formatDateTime(o.createdAt)}</span>
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="font-medium">{o.total === null ? "Pending" : formatPKR(o.total)}</span>
                      <Badge variant={o.status === "new" ? "default" : "secondary"}>{o.status}</Badge>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
