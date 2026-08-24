"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormError } from "@/components/shared/form-message";
import type { Supplier } from "@/lib/types";
import type { FormState } from "@/app/(dashboard)/suppliers/actions";

export function SupplierForm({
  action,
  supplier,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  supplier?: Supplier;
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <FormError message={state?.error} />
      <div className="space-y-1.5">
        <Label htmlFor="company_name">Company name</Label>
        <Input id="company_name" name="company_name" defaultValue={supplier?.company_name} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="contact_person">Contact person</Label>
          <Input id="contact_person" name="contact_person" defaultValue={supplier?.contact_person ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" defaultValue={supplier?.phone} required />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue={supplier?.email ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="tax_number">Tax number</Label>
          <Input id="tax_number" name="tax_number" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" name="notes" rows={3} />
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : supplier ? "Save changes" : "Create supplier"}</Button>
        <Button type="button" variant="outline" asChild><Link href="/suppliers">Cancel</Link></Button>
      </div>
    </form>
  );
}
