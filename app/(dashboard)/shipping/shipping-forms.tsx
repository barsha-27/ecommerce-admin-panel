"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { createShippingZone, createShippingMethod } from "@/app/(dashboard)/shipping/actions";
import type { ShippingZone } from "@/lib/types";

export function NewZoneForm() {
  const [state, formAction, isPending] = useActionState(createShippingZone, {});
  return (
    <form action={formAction} className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-4 sm:items-end">
      <div className="sm:col-span-4"><FormError message={state?.error} /></div>
      <div className="space-y-1.5"><Label htmlFor="zone_name">Zone name</Label><Input id="zone_name" name="name" placeholder="Dhaka Zone" required /></div>
      <div className="space-y-1.5"><Label htmlFor="zone_country">Country code</Label><Input id="zone_country" name="country_code" maxLength={2} required /></div>
      <div className="space-y-1.5"><Label htmlFor="zone_state">State (optional)</Label><Input id="zone_state" name="state" /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Adding…" : "Add zone"}</Button>
    </form>
  );
}

export function NewMethodForm({ zones }: { zones: ShippingZone[] }) {
  const [state, formAction, isPending] = useActionState(createShippingMethod, {});
  return (
    <form action={formAction} className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-6 sm:items-end">
      <div className="sm:col-span-6"><FormError message={state?.error} /></div>
      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="shipping_zone_id">Zone</Label>
        <select id="shipping_zone_id" name="shipping_zone_id" required className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
          <option value="">Select…</option>
          {zones.map((z) => <option key={z.id} value={z.id}>{z.name}</option>)}
        </select>
      </div>
      <div className="space-y-1.5"><Label htmlFor="method_name">Method name</Label><Input id="method_name" name="name" placeholder="Standard" required /></div>
      <div className="space-y-1.5">
        <Label htmlFor="method_type">Type</Label>
        <select id="method_type" name="type" className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
          <option value="flat_rate">Flat rate</option>
          <option value="free">Free</option>
          <option value="weight_based">Weight based</option>
        </select>
      </div>
      <div className="space-y-1.5"><Label htmlFor="base_cost">Base cost</Label><Input id="base_cost" name="base_cost" type="number" step="0.01" min="0" /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Adding…" : "Add method"}</Button>
    </form>
  );
}
