"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { PageHeader } from "@/components/shared/page-header";
import { createRole } from "@/app/(dashboard)/roles/actions";

export default function NewRolePage() {
  const [state, formAction, isPending] = useActionState(createRole, {});
  return (
    <div>
      <PageHeader title="New Role" description="Assign specific permissions afterward from the role list." />
      <form action={formAction} className="max-w-md space-y-5">
        <FormError message={state?.error} />
        <div className="space-y-1.5"><Label htmlFor="name">Role name</Label><Input id="name" name="name" required /></div>
        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={isPending}>{isPending ? "Creating…" : "Create role"}</Button>
          <Button type="button" variant="outline" asChild><Link href="/roles">Cancel</Link></Button>
        </div>
      </form>
    </div>
  );
}
