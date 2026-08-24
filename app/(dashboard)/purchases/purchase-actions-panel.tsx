"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { confirmPurchase, cancelPurchase, recordPurchasePayment, type FormState } from "@/app/(dashboard)/purchases/actions";
import type { Purchase } from "@/lib/types";

export function PurchaseActionsPanel({ purchase }: { purchase: Purchase }) {
  const [warehouses, setWarehouses] = useState<Array<{ id: number; name: string }>>([]);
  const [warehouseId, setWarehouseId] = useState<string>("");
  const [isPending, startTransition] = useTransition();
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [paymentState, paymentAction, isPaymentPending] = useActionState(
    recordPurchasePayment.bind(null, purchase.id),
    {} as FormState,
  );

  useEffect(() => {
    fetch("/api/lookups/warehouses").then((r) => r.json()).then(setWarehouses);
  }, []);

  return (
    <div className="space-y-6">
      {purchase.status === "draft" && (
        <div className="rounded-lg border p-4">
          <p className="mb-3 text-sm font-medium">Confirm this purchase</p>
          <p className="mb-3 text-xs text-muted-foreground">
            Confirming increases on-hand stock for every line item in the selected warehouse. This cannot be undone.
          </p>
          <FormError message={confirmError} />
          <div className="flex items-center gap-2">
            <select
              value={warehouseId}
              onChange={(e) => setWarehouseId(e.target.value)}
              className="flex h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm shadow-sm"
            >
              <option value="">Select warehouse…</option>
              {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
            </select>
            <Button
              disabled={!warehouseId || isPending}
              onClick={() =>
                startTransition(async () => {
                  const result = await confirmPurchase(purchase.id, Number(warehouseId));
                  if (result?.error) setConfirmError(result.error);
                })
              }
            >
              {isPending ? "Confirming…" : "Confirm purchase"}
            </Button>
          </div>
          <Button
            variant="ghost"
            className="mt-2 text-destructive"
            disabled={isPending}
            onClick={() => startTransition(() => cancelPurchase(purchase.id))}
          >
            Cancel purchase
          </Button>
        </div>
      )}

      <div className="rounded-lg border p-4">
        <p className="mb-3 text-sm font-medium">Record a payment</p>
        <form action={paymentAction} className="space-y-3">
          <FormError message={paymentState?.error} />
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="payment_method">Method</Label>
              <Input id="payment_method" name="payment_method" placeholder="bank_transfer" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" name="amount" type="number" step="0.01" min="0.01" required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reference">Reference (optional)</Label>
            <Input id="reference" name="reference" />
          </div>
          <Button type="submit" disabled={isPaymentPending}>{isPaymentPending ? "Saving…" : "Record payment"}</Button>
        </form>
      </div>
    </div>
  );
}
