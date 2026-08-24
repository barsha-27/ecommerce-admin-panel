import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteSupplier } from "@/app/(dashboard)/suppliers/actions";
import type { Supplier, PaginatedData } from "@/lib/types";

export default async function SuppliersPage() {
  const result = await apiGet<PaginatedData<Supplier>>("/suppliers");
  return (
    <div>
      <PageHeader
        title="Suppliers"
        description="Vendors you purchase inventory from."
        actions={<Button asChild><Link href="/suppliers/new"><Plus className="h-4 w-4" /> New Supplier</Link></Button>}
      />
      <DataTable
        rows={result.data}
        emptyTitle="No suppliers yet"
        columns={[
          { header: "Company", accessor: (s) => <span className="font-medium">{s.company_name}</span> },
          { header: "Contact", accessor: (s) => s.contact_person ?? "—" },
          { header: "Phone", accessor: (s) => s.phone },
          { header: "Status", accessor: (s) => <StatusBadge status={s.status} /> },
        ]}
        rowActions={(s) => (
          <>
            <Button variant="ghost" size="icon" asChild><Link href={`/suppliers/${s.id}/edit`}><Pencil className="h-4 w-4" /></Link></Button>
            <ConfirmDeleteButton itemLabel={s.company_name} action={deleteSupplier.bind(null, s.id)} />
          </>
        )}
      />
    </div>
  );
}
