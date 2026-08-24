"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { createLanguage } from "@/app/(dashboard)/languages/actions";

export function NewLanguageForm() {
  const [state, formAction, isPending] = useActionState(createLanguage, {});
  return (
    <form action={formAction} className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-3 sm:items-end">
      <div className="sm:col-span-3"><FormError message={state?.error} /></div>
      <div className="space-y-1.5"><Label htmlFor="code">Code</Label><Input id="code" name="code" placeholder="bn" maxLength={10} required /></div>
      <div className="space-y-1.5"><Label htmlFor="name">Name</Label><Input id="name" name="name" placeholder="Bengali" required /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Adding…" : "Add language"}</Button>
    </form>
  );
}
