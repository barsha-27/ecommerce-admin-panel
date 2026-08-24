"use client";

import { useActionState } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormError } from "@/components/shared/form-message";
import { PageHeader } from "@/components/shared/page-header";
import { PurchaseItemRows } from "@/app/(dashboard)/purchases/purchase-item-rows";
import { createPurchase } from "@/app/(dashboard)/purchases/actions";
import type { Supplier, Product } from "@/lib/types";

export default function NewPurchasePage() {
  const [state, formAction, isPending] = useActionState(createPurchase, {});
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/lookups/suppliers").then((r) => r.json()).then(setSuppliers);
    fetch("/api/lookups/products").then((r) => r.json()).then(setProducts);
  }, []);

  return (
    <div>
      <PageHeader title="New Purchase" description="Create a purchase order for a supplier." />
      <form action={formAction} className="max-w-2xl space-y-5">
        <FormError message={state?.error} />

        <div className="space-y-1.5">
          <Label htmlFor="supplier_id">Supplier</Label>
          <select id="supplier_id" name="supplier_id" required className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm">
            <option value="">Select supplier…</option>
            {suppliers.map((s) => <option key={s.id} value={s.id}>{s.company_name}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label>Line items</Label>
          <PurchaseItemRows products={products} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" name="notes" rows={2} />
        </div>

        <div className="flex gap-2 pt-2">
          <Button type="submit" disabled={isPending}>{isPending ? "Creating…" : "Create purchase"}</Button>
          <Button type="button" variant="outline" asChild><Link href="/purchases">Cancel</Link></Button>
        </div>
      </form>
    </div>
  );
}
