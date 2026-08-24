"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { PageHeader } from "@/components/shared/page-header";
import { createCustomer } from "@/app/(dashboard)/customers/actions";

export default function NewCustomerPage() {
  const [state, formAction, isPending] = useActionState(createCustomer, {});
  return (
    <div>
      <PageHeader title="New Customer" />
      <form action={formAction} className="max-w-xl space-y-5">
        <FormError message={state?.error} />
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5"><Label htmlFor="first_name">First name</Label><Input id="first_name" name="first_name" required /></div>
          <div className="space-y-1.5"><Label htmlFor="last_name">Last name</Label><Input id="last_name" name="last_name" required /></div>
        </div>
        <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required /></div>
        <div className="space-y-1.5"><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" required /></div>
        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={isPending}>{isPending ? "Creating…" : "Create customer"}</Button>
          <Button type="button" variant="outline" asChild><Link href="/customers">Cancel</Link></Button>
        </div>
      </form>
    </div>
  );
}
