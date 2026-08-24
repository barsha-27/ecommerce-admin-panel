"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Pencil, Upload, Archive, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteProduct, publishProduct, archiveProduct } from "@/app/(dashboard)/products/actions";
import type { Product } from "@/lib/types";

export function ProductRowActions({ product }: { product: Product }) {
  const [isPending, startTransition] = useTransition();

  return (
    <>
      {product.status === "draft" && (
        <Button variant="ghost" size="icon" title="Publish" disabled={isPending}
          onClick={() => startTransition(() => publishProduct(product.id))}>
          <Upload className="h-4 w-4" />
        </Button>
      )}
      {product.status === "active" && (
        <Button variant="ghost" size="icon" title="Archive" disabled={isPending}
          onClick={() => startTransition(() => archiveProduct(product.id))}>
          <Archive className="h-4 w-4" />
        </Button>
      )}
      <Button variant="ghost" size="icon" title="Variants" asChild>
        <Link href={`/products/${product.id}/edit#variants`}><Layers className="h-4 w-4" /></Link>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <Link href={`/products/${product.id}/edit`}><Pencil className="h-4 w-4" /></Link>
      </Button>
      <ConfirmDeleteButton itemLabel={product.name} action={deleteProduct.bind(null, product.id)} />
    </>
  );
}
