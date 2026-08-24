import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteBrand } from "@/app/(dashboard)/brands/actions";
import type { Brand } from "@/lib/types";

export default async function BrandsPage() {
  const brands = await apiGet<Brand[]>("/brands");
  return (
    <div>
      <PageHeader
        title="Brands"
        description="Manage the brands your products belong to."
        actions={<Button asChild><Link href="/brands/new"><Plus className="h-4 w-4" /> New Brand</Link></Button>}
      />
      <DataTable
        rows={brands}
        emptyTitle="No brands yet"
        columns={[
          { header: "Name", accessor: (b) => <span className="font-medium">{b.name}</span> },
          { header: "Slug", accessor: (b) => <span className="text-muted-foreground">{b.slug}</span> },
          { header: "Status", accessor: (b) => <StatusBadge status={b.is_active ? "active" : "inactive"} /> },
        ]}
        rowActions={(b) => (
          <>
            <Button variant="ghost" size="icon" asChild><Link href={`/brands/${b.id}/edit`}><Pencil className="h-4 w-4" /></Link></Button>
            <ConfirmDeleteButton itemLabel={b.name} action={deleteBrand.bind(null, b.id)} />
          </>
        )}
      />
    </div>
  );
}
