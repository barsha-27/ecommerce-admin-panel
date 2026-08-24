"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormError } from "@/components/shared/form-message";
import { updateWebsiteSettings, createSlider } from "@/app/(dashboard)/website/actions";

export function WebsiteSettingsForm({ settings }: { settings: any }) {
  const [state, formAction, isPending] = useActionState(updateWebsiteSettings, {});
  return (
    <form action={formAction} className="max-w-lg space-y-4 rounded-lg border p-4">
      <FormError message={state?.error} />
      <div className="space-y-1.5"><Label htmlFor="contact_email">Contact email</Label><Input id="contact_email" name="contact_email" type="email" defaultValue={settings?.contact_email ?? ""} /></div>
      <div className="space-y-1.5"><Label htmlFor="contact_phone">Contact phone</Label><Input id="contact_phone" name="contact_phone" defaultValue={settings?.contact_phone ?? ""} /></div>
      <div className="space-y-1.5"><Label htmlFor="footer_text">Footer text</Label><Textarea id="footer_text" name="footer_text" rows={2} defaultValue={settings?.footer_text ?? ""} /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Save settings"}</Button>
    </form>
  );
}

export function NewSliderForm() {
  const [state, formAction, isPending] = useActionState(createSlider, {});
  return (
    <form action={formAction} className="grid grid-cols-1 gap-3 rounded-lg border p-4 sm:grid-cols-4 sm:items-end">
      <div className="sm:col-span-4"><FormError message={state?.error} /></div>
      <div className="space-y-1.5"><Label htmlFor="title">Title (optional)</Label><Input id="title" name="title" /></div>
      <div className="space-y-1.5"><Label htmlFor="image_path">Image path/URL</Label><Input id="image_path" name="image_path" required /></div>
      <div className="space-y-1.5"><Label htmlFor="target_url">Link URL (optional)</Label><Input id="target_url" name="target_url" /></div>
      <Button type="submit" disabled={isPending}>{isPending ? "Adding…" : "Add slider"}</Button>
    </form>
  );
}
