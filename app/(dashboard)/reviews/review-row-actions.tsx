"use client";

import { useTransition } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { approveReview, rejectReview, deleteReview } from "@/app/(dashboard)/reviews/actions";
import type { ProductReview } from "@/lib/types";

export function ReviewRowActions({ review }: { review: ProductReview }) {
  const [isPending, startTransition] = useTransition();
  return (
    <>
      {review.status === "pending" && (
        <>
          <Button variant="ghost" size="icon" className="text-success" disabled={isPending} onClick={() => startTransition(() => approveReview(review.id))}>
            <Check className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-destructive" disabled={isPending} onClick={() => startTransition(() => rejectReview(review.id))}>
            <X className="h-4 w-4" />
          </Button>
        </>
      )}
      <ConfirmDeleteButton itemLabel="this review" action={deleteReview.bind(null, review.id)} />
    </>
  );
}
