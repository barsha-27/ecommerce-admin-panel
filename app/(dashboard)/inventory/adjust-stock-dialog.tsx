"use client";

import { useActionState, useState } from "react";
import { Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { FormError } from "@/components/shared/form-message";
import { adjustStock, type FormState } from "@/app/(dashboard)/inventory/actions";

export function AdjustStockDialog({ inventoryId }: { inventoryId: number }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(adjustStock.bind(null, inventoryId), {} as FormState);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon"><Settings2 className="h-4 w-4" /></Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Adjust Stock</DialogTitle></DialogHeader>
        <form action={formAction} className="space-y-3">
          <FormError message={state?.error} />
          <div className="space-y-1.5">
            <Label htmlFor="quantity_delta">Quantity change (use a negative number to subtract)</Label>
            <Input id="quantity_delta" name="quantity_delta" type="number" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="reason">Reason</Label>
            <Textarea id="reason" name="reason" rows={2} required />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Save adjustment"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
