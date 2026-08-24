"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { createTaxRate } from "@/app/(dashboard)/tax-rates/actions";

export function NewTaxRateForm() {
  const [state, formAction, isPending] = useActionState(createTaxRate, {});
  return (
    <form action={formAction} className="mb-6 grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-5 sm:items-end">
      <div className="sm:col-span-5"><FormError message={state?.error} /></div>
      <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" name="name" placeholder="Standard VAT" required /></div>
      <div className="space-y-1.5"><Label htmlFor="country_code">Country code</Label><Input id="country_code" name="country_code" placeholder="BD" maxLength={2} required /></div>
      <div className="space-y-1.5"><Label htmlFor="state">State (optional)</Label><Input id="state" name="state" /></div>
      <div className="space-y-1.5"><Label htmlFor="rate_percentage">Rate %</Label><Input id="rate_percentage" name="rate_percentage" type="number" step="0.01" min="0" max="100" required /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Adding…" : "Add rate"}</Button>
    </form>
  );
}
