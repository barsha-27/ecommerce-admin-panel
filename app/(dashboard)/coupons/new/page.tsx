"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { PageHeader } from "@/components/shared/page-header";
import { createCoupon } from "@/app/(dashboard)/coupons/actions";

export default function NewCouponPage() {
  const [state, formAction, isPending] = useActionState(createCoupon, {});
  return (
    <div>
      <PageHeader title="New Coupon" />
      <form action={formAction} className="max-w-lg space-y-5">
        <FormError message={state?.error} />
        <div className="space-y-1.5"><Label htmlFor="code">Code</Label><Input id="code" name="code" placeholder="WELCOME10" required className="uppercase" /></div>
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
          <div className="space-y-1.5"><Label htmlFor="min_order_amount">Min order amount</Label><Input id="min_order_amount" name="min_order_amount" type="number" step="0.01" /></div>
          <div className="space-y-1.5"><Label htmlFor="max_discount_amount">Max discount cap</Label><Input id="max_discount_amount" name="max_discount_amount" type="number" step="0.01" /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5"><Label htmlFor="usage_limit">Total usage limit</Label><Input id="usage_limit" name="usage_limit" type="number" min="1" /></div>
          <div className="space-y-1.5"><Label htmlFor="usage_limit_per_customer">Per-customer limit</Label><Input id="usage_limit_per_customer" name="usage_limit_per_customer" type="number" min="1" /></div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={isPending}>{isPending ? "Creating…" : "Create coupon"}</Button>
          <Button type="button" variant="outline" asChild><Link href="/coupons">Cancel</Link></Button>
        </div>
      </form>
    </div>
  );
}
