"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { FormError } from "@/components/shared/form-message";
import type { Category } from "@/lib/types";
import type { FormState } from "@/app/(dashboard)/categories/actions";

export function CategoryForm({
  action,
  category,
  categories,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  category?: Category;
  categories: Category[];
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-xl space-y-5">
      <FormError message={state?.error} />

      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" defaultValue={category?.name} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="parent_id">Parent category (optional)</Label>
        <select
          id="parent_id"
          name="parent_id"
          defaultValue={category?.parent_id ?? ""}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm"
        >
          <option value="">— None (top level) —</option>
          {categories
            .filter((c) => c.id !== category?.id)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={category?.description ?? ""} rows={3} />
      </div>

      <div className="flex items-center gap-2">
        <Checkbox id="is_active" name="is_active" defaultChecked={category?.is_active ?? true} />
        <Label htmlFor="is_active">Active (visible on storefront)</Label>
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : category ? "Save changes" : "Create category"}
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/categories">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
