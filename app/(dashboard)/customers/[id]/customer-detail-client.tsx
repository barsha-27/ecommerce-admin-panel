"use client";

import { useActionState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { updateCustomer, blockCustomer, type FormState } from "@/app/(dashboard)/customers/actions";
import type { Customer } from "@/lib/types";

export function CustomerDetailClient({ customer }: { customer: Customer }) {
  const [state, formAction, isPending] = useActionState(updateCustomer.bind(null, customer.id), {} as FormState);
  const [isBlocking, startTransition] = useTransition();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <form action={formAction} className="space-y-4 rounded-lg border p-5">
        <FormError message={state?.error} />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5"><Label htmlFor="first_name">First name</Label><Input id="first_name" name="first_name" defaultValue={customer.first_name} /></div>
          <div className="space-y-1.5"><Label htmlFor="last_name">Last name</Label><Input id="last_name" name="last_name" defaultValue={customer.last_name} /></div>
        </div>
        <div className="space-y-1.5"><Label>Email</Label><Input value={customer.email} disabled /></div>
        <div className="space-y-1.5"><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" defaultValue={customer.phone} /></div>
        <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Save changes"}</Button>
      </form>

      <div className="rounded-lg border p-5">
        <p className="mb-2 text-sm font-medium">Account status</p>
        <p className="mb-4 text-sm text-muted-foreground">
          Blocking prevents this customer from placing new orders. Existing orders are unaffected.
        </p>
        <Button
          variant="destructive"
          disabled={customer.status === "blocked" || isBlocking}
          onClick={() => startTransition(() => blockCustomer(customer.id))}
        >
          {customer.status === "blocked" ? "Already blocked" : isBlocking ? "Blocking…" : "Block customer"}
        </Button>
      </div>
    </div>
  );
}
