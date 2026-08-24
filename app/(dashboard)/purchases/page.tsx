import Link from "next/link";
import { Plus, Eye } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Purchase, PaginatedData } from "@/lib/types";

export default async function PurchasesPage() {
  const result = await apiGet<PaginatedData<Purchase>>("/purchases");
  return (
    <div>
      <PageHeader
        title="Purchases"
        description="Purchase orders placed with suppliers to restock inventory."
        actions={<Button asChild><Link href="/purchases/new"><Plus className="h-4 w-4" /> New Purchase</Link></Button>}
      />
      <DataTable
        rows={result.data}
        emptyTitle="No purchases yet"
        columns={[
          { header: "Reference", accessor: (p) => <span className="font-medium">{p.reference_no}</span> },
          { header: "Total", accessor: (p) => formatCurrency(p.total_amount) },
          { header: "Paid", accessor: (p) => formatCurrency(p.paid_amount) },
          { header: "Status", accessor: (p) => <StatusBadge status={p.status} /> },
          { header: "Created", accessor: (p) => formatDate(p.created_at) },
        ]}
        rowActions={(p) => (
          <Button variant="ghost" size="icon" asChild><Link href={`/purchases/${p.id}`}><Eye className="h-4 w-4" /></Link></Button>
        )}
      />
    </div>
  );
}
