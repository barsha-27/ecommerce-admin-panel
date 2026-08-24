"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormError } from "@/components/shared/form-message";
import type { Product, Category, Brand } from "@/lib/types";
import type { FormState } from "@/app/(dashboard)/products/actions";

export function ProductForm({
  action,
  product,
  categories,
  brands,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  product?: Product;
  categories: Category[];
  brands: Brand[];
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <FormError message={state?.error} />

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name">Product name</Label>
          <Input id="name" name="name" defaultValue={product?.name} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="sku">SKU</Label>
          <Input id="sku" name="sku" defaultValue={product?.sku} required />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="category_id">Category</Label>
          <select id="category_id" name="category_id" defaultValue={product?.category_id ?? ""} required
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
            <option value="" disabled>Select category</option>
            {categories.map((c: any) => <option key={c.id} value={c.id}>{"—".repeat(c.depth ?? 0)} {c.name}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="brand_id">Brand (optional)</Label>
          <select id="brand_id" name="brand_id" defaultValue={product?.brand_id ?? ""}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
            <option value="">— None —</option>
            {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="purchase_price">Purchase price</Label>
          <Input id="purchase_price" name="purchase_price" type="number" step="0.01" min="0" defaultValue={product?.purchase_price} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="selling_price">Selling price</Label>
          <Input id="selling_price" name="selling_price" type="number" step="0.01" min="0" defaultValue={product?.selling_price} required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={product?.description ?? ""} rows={4} />
      </div>

      <details className="rounded-md border p-3">
        <summary className="cursor-pointer text-sm font-medium">SEO metadata (optional)</summary>
        <div className="mt-3 space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="meta_title">Meta title</Label>
            <Input id="meta_title" name="meta_title" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="meta_description">Meta description</Label>
            <Textarea id="meta_description" name="meta_description" rows={2} />
          </div>
        </div>
      </details>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : product ? "Save changes" : "Create product"}</Button>
        <Button type="button" variant="outline" asChild><Link href="/products">Cancel</Link></Button>
      </div>
    </form>
  );
}
