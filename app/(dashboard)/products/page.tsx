import Link from "next/link";
import { Plus } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { ProductRowActions } from "@/app/(dashboard)/products/product-row-actions";
import type { Product, PaginatedData } from "@/lib/types";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string }>;
}) {
  const params = await searchParams;
  const qs = new URLSearchParams();
  if (params.status) qs.set("status", params.status);
  if (params.search) qs.set("search", params.search);

  const result = await apiGet<PaginatedData<Product>>(`/products${qs.toString() ? `?${qs}` : ""}`);

  return (
    <div>
      <PageHeader
        title="Products"
        description="Manage your catalog: pricing, descriptions, and publish status."
        actions={<Button asChild><Link href="/products/new"><Plus className="h-4 w-4" /> New Product</Link></Button>}
      />

      <form className="mb-4 flex gap-2" action="/products">
        <input
          name="search"
          defaultValue={params.search}
          placeholder="Search products…"
          className="flex h-9 w-64 rounded-md border border-input bg-background px-3 text-sm shadow-sm"
        />
        <select name="status" defaultValue={params.status ?? ""} className="flex h-9 rounded-md border border-input bg-background px-3 text-sm shadow-sm">
          <option value="">All statuses</option>
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="archived">Archived</option>
        </select>
        <Button type="submit" variant="secondary">Filter</Button>
      </form>

      <DataTable
        rows={result.data}
        emptyTitle="No products found"
        columns={[
          { header: "Name", accessor: (p) => <span className="font-medium">{p.name}</span> },
          { header: "SKU", accessor: (p) => <span className="text-muted-foreground">{p.sku}</span> },
          { header: "Price", accessor: (p) => formatCurrency(p.selling_price) },
          { header: "Status", accessor: (p) => <StatusBadge status={p.status} /> },
        ]}
        rowActions={(p) => <ProductRowActions product={p} />}
      />
    </div>
  );
}
