"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormError } from "@/components/shared/form-message";
import { upsertSetting } from "@/app/(dashboard)/settings/actions";

export function SettingForm() {
  const [state, formAction, isPending] = useActionState(upsertSetting, {});
  return (
    <form action={formAction} className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-4 sm:items-end">
      <div className="sm:col-span-4"><FormError message={state?.error} /></div>
      <div className="space-y-1.5"><Label htmlFor="key">Key</Label><Input id="key" name="key" placeholder="default_tax_rate_percentage" required /></div>
      <div className="space-y-1.5"><Label htmlFor="value">Value</Label><Input id="value" name="value" required /></div>
      <div className="space-y-1.5">
        <Label htmlFor="value_type">Type</Label>
        <select id="value_type" name="value_type" className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
          <option value="string">String</option>
          <option value="integer">Integer</option>
          <option value="float">Float</option>
          <option value="boolean">Boolean</option>
          <option value="json">JSON</option>
        </select>
      </div>
      <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Save setting"}</Button>
    </form>
  );
}
