"use client";

import { useActionState, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { FormError } from "@/components/shared/form-message";
import { confirmOrder, processOrder, deliverOrder, cancelOrder, shipOrder, initiatePayment, type FormState } from "@/app/(dashboard)/orders/actions";
import type { Order } from "@/lib/types";

const NEXT_ACTION: Record<string, { label: string; action: (id: number) => Promise<any> } | null> = {
  pending: { label: "Confirm order", action: confirmOrder },
  confirmed: { label: "Mark as processing", action: processOrder },
  processing: null, // ship handled separately (needs courier info)
  shipped: { label: "Mark as delivered", action: deliverOrder },
  delivered: null,
  cancelled: null,
  returned: null,
};

export function OrderActionsPanel({ order }: { order: Order }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [shipOpen, setShipOpen] = useState(false);
  const [shipState, shipFormAction, isShipPending] = useActionState(shipOrder.bind(null, order.id), {} as FormState);

  const next = NEXT_ACTION[order.status];
  const canCancel = ["pending", "confirmed", "processing"].includes(order.status);

  function run(action: (id: number) => Promise<any>) {
    setError(null);
    startTransition(async () => {
      const result = await action(order.id);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <p className="text-sm font-medium">Order actions</p>
      <FormError message={error} />

      {next && (
        <Button className="w-full" disabled={isPending} onClick={() => run(next.action)}>
          {isPending ? "Working…" : next.label}
        </Button>
      )}

      {order.status === "processing" && (
        <Dialog open={shipOpen} onOpenChange={setShipOpen}>
          <DialogTrigger asChild><Button className="w-full">Ship order</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Ship Order</DialogTitle></DialogHeader>
            <form action={shipFormAction} className="space-y-3">
              <FormError message={shipState?.error} />
              <div className="space-y-1.5">
                <Label htmlFor="courier_name">Courier</Label>
                <Input id="courier_name" name="courier_name" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tracking_number">Tracking number (optional)</Label>
                <Input id="tracking_number" name="tracking_number" />
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isShipPending}>{isShipPending ? "Shipping…" : "Confirm shipment"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {canCancel && (
        <Button variant="destructive" className="w-full" disabled={isPending} onClick={() => run((id) => cancelOrder(id))}>
          Cancel order
        </Button>
      )}

      {!next && !canCancel && order.status !== "processing" && (
        <p className="text-sm text-muted-foreground">No further actions available for this order.</p>
      )}

      {order.payment_status === "unpaid" && (
        <div className="border-t pt-3">
          <p className="mb-2 text-xs text-muted-foreground">
            Initiate a payment record for this order (payment method ID from Settings → payment_methods).
          </p>
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              placeholder="Payment method ID"
              className="flex h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm shadow-sm"
              id="payment-method-id"
            />
            <Button
              variant="secondary"
              disabled={isPending}
              onClick={() => {
                const input = document.getElementById("payment-method-id") as HTMLInputElement;
                const id = Number(input?.value);
                if (!id) return;
                setError(null);
                startTransition(async () => {
                  const result = await initiatePayment(order.id, id);
                  if (result?.error) setError(result.error);
                });
              }}
            >
              Initiate
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
