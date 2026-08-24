"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FormError } from "@/components/shared/form-message";
import type { Brand } from "@/lib/types";
import type { FormState } from "@/app/(dashboard)/brands/actions";

export function BrandForm({
  action,
  brand,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  brand?: Brand;
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <FormError message={state?.error} />
      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" defaultValue={brand?.name} required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={brand?.description ?? ""} rows={3} />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="is_active" name="is_active" defaultChecked={brand?.is_active ?? true} />
        <Label htmlFor="is_active">Active</Label>
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : brand ? "Save changes" : "Create brand"}</Button>
        <Button type="button" variant="outline" asChild><Link href="/brands">Cancel</Link></Button>
      </div>
    </form>
  );
}
