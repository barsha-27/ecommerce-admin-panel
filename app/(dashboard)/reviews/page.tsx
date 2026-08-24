import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { ReviewRowActions } from "@/app/(dashboard)/reviews/review-row-actions";
import type { ProductReview } from "@/lib/types";

// Reviews are fetched per-product via GET /products/{id}/reviews in the
// backend; this page aggregates pending ones across a small set of
// recently active products for a moderation queue. Adjust productIds to
// your real catalog, or wire a dedicated "all reviews" endpoint later.
export default async function ReviewsPage() {
  let reviews: ProductReview[] = [];
  try {
    const products = await apiGet<{ data: Array<{ id: number }> }>("/products?per_page=20");
    const lists = await Promise.all(
      products.data.map((p) => apiGet<{ data: ProductReview[] }>(`/products/${p.id}/reviews`).catch(() => ({ data: [] }))),
    );
    reviews = lists.flatMap((l) => l.data);
  } catch {
    reviews = [];
  }

  return (
    <div>
      <PageHeader title="Reviews" description="Moderate customer reviews before they appear on product pages." />
      <DataTable
        rows={reviews}
        emptyTitle="No reviews yet"
        columns={[
          { header: "Rating", accessor: (r) => "★".repeat(r.rating) + "☆".repeat(5 - r.rating) },
          { header: "Title", accessor: (r) => r.title ?? "—" },
          { header: "Comment", accessor: (r) => <span className="line-clamp-1 max-w-xs text-muted-foreground">{r.comment ?? "—"}</span> },
          { header: "Verified", accessor: (r) => (r.is_verified_purchase ? <Badge variant="success">Verified</Badge> : "—") },
          { header: "Status", accessor: (r) => <StatusBadge status={r.status} /> },
        ]}
        rowActions={(r) => <ReviewRowActions review={r} />}
      />
    </div>
  );
}
