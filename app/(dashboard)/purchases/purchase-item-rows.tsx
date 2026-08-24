"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Product } from "@/lib/types";

export function PurchaseItemRows({ products }: { products: Product[] }) {
  const [rows, setRows] = useState([0]);

  return (
    <div className="space-y-2">
      {rows.map((rowId) => (
        <div key={rowId} className="flex items-center gap-2">
          <select name="product_id" required className="flex h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm shadow-sm">
            <option value="">Select product…</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
          </select>
          <Input name="quantity" type="number" min="1" placeholder="Qty" className="w-24" required />
          <Input name="unit_cost" type="number" step="0.01" min="0" placeholder="Unit cost" className="w-32" required />
          {rows.length > 1 && (
            <Button type="button" variant="ghost" size="icon" onClick={() => setRows(rows.filter((r) => r !== rowId))}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => setRows([...rows, Date.now()])}>
        <Plus className="h-4 w-4" /> Add line item
      </Button>
    </div>
  );
}
