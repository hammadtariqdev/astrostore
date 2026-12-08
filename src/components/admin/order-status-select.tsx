"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateOrderStatus } from "@/actions/orders";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ORDER_STATUSES, type OrderStatus } from "@/db/schema";

export function OrderStatusSelect({ orderId, status }: { orderId: string; status: OrderStatus }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <Label htmlFor="order-status" className="text-sm">
        Status
      </Label>
      <Select
        value={status}
        disabled={pending}
        onValueChange={(next) =>
          startTransition(async () => {
            const res = await updateOrderStatus(orderId, next as OrderStatus);
            if (res.ok) {
              toast.success(`Marked as ${next}.`);
              router.refresh();
            } else toast.error(res.message ?? "Could not update the order.");
          })
        }
      >
        <SelectTrigger id="order-status" className="h-10 w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ORDER_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {s[0].toUpperCase() + s.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
