"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { PageHeader } from "@/components/shared/page-header";
import { createDiscount } from "@/app/(dashboard)/discounts/actions";

export default function NewDiscountPage() {
  const [state, formAction, isPending] = useActionState(createDiscount, {});
  return (
    <div>
      <PageHeader title="New Discount" />
      <form action={formAction} className="max-w-lg space-y-5">
        <FormError message={state?.error} />
        <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" name="name" required /></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="type">Type</Label>
            <select id="type" name="type" className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed amount</option>
            </select>
          </div>
          <div className="space-y-1.5"><Label htmlFor="value">Value</Label><Input id="value" name="value" type="number" step="0.01" min="0" required /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="applies_to">Applies to</Label>
            <select id="applies_to" name="applies_to" className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
              <option value="all">All products</option>
              <option value="category">A category</option>
              <option value="brand">A brand</option>
              <option value="product">A specific product</option>
            </select>
          </div>
          <div className="space-y-1.5"><Label htmlFor="reference_id">Reference ID (category/brand/product)</Label><Input id="reference_id" name="reference_id" type="number" /></div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={isPending}>{isPending ? "Creating…" : "Create discount"}</Button>
          <Button type="button" variant="outline" asChild><Link href="/discounts">Cancel</Link></Button>
        </div>
      </form>
    </div>
  );
}
