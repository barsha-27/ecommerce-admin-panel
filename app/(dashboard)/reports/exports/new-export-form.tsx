"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { queueReportExport } from "@/app/(dashboard)/reports/actions";

export function NewExportForm() {
  const [state, formAction, isPending] = useActionState(queueReportExport, {});
  return (
    <form action={formAction} className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-4 sm:items-end">
      <div className="sm:col-span-4"><FormError message={state?.error} /></div>
      <div className="space-y-1.5">
        <Label htmlFor="report_type">Report type</Label>
        <select id="report_type" name="report_type" className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
          <option value="sales">Sales</option>
          <option value="profit">Profit</option>
          <option value="purchase">Purchases</option>
          <option value="inventory">Inventory</option>
          <option value="stock_movement">Stock Movements</option>
          <option value="payment">Payments</option>
        </select>
      </div>
      <div className="space-y-1.5"><Label htmlFor="from">From</Label><Input id="from" name="from" type="date" /></div>
      <div className="space-y-1.5"><Label htmlFor="to">To</Label><Input id="to" name="to" type="date" /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Queuing…" : "Queue export"}</Button>
    </form>
  );
}
