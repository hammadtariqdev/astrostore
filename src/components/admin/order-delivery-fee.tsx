"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateOrderDeliveryFee } from "@/actions/orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function OrderDeliveryFee({ orderId, deliveryFee }: { orderId: string; deliveryFee: number | null }) {
  const router = useRouter();
  const [fee, setFee] = useState(deliveryFee === null ? "" : String(deliveryFee));
  const [pending, startTransition] = useTransition();

  const save = () => startTransition(async () => {
    const result = await updateOrderDeliveryFee(orderId, fee.trim());
    if (!result.ok) {
      toast.error(result.message ?? "Could not update delivery fee.");
      return;
    }
    toast.success(fee.trim() === "" ? "Delivery fee marked pending." : "Delivery fee recorded.");
    router.refresh();
  });

  return (
    <div className="mt-4 space-y-2 border-t pt-4">
      <Label htmlFor="delivery-fee">Confirmed delivery fee (PKR)</Label>
      <p className="text-xs text-muted-foreground">Enter 0 only when delivery is free. Leave blank while the charge is pending.</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id="delivery-fee"
          type="number"
          min="0"
          max="10000000"
          step="1"
          inputMode="numeric"
          value={fee}
          onChange={(event) => setFee(event.target.value)}
          placeholder="Pending"
          className="h-10"
        />
        <Button type="button" onClick={save} disabled={pending} className="h-10 shrink-0">
          {pending ? "Saving…" : "Save fee"}
        </Button>
      </div>
    </div>
  );
}
