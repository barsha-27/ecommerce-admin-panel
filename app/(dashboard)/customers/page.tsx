import Link from "next/link";
import { Plus, Eye } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Customer, PaginatedData } from "@/lib/types";

export default async function CustomersPage() {
  const result = await apiGet<PaginatedData<Customer>>("/customers");
  return (
    <div>
      <PageHeader
        title="Customers"
        description="Everyone who has purchased or could purchase from the store."
        actions={<Button asChild><Link href="/customers/new"><Plus className="h-4 w-4" /> New Customer</Link></Button>}
      />
      <DataTable
        rows={result.data}
        emptyTitle="No customers yet"
        columns={[
          { header: "Name", accessor: (c) => <span className="font-medium">{c.full_name}</span> },
          { header: "Email", accessor: (c) => c.email },
          { header: "Phone", accessor: (c) => c.phone },
          { header: "Type", accessor: (c) => (c.is_guest ? <Badge variant="outline">Guest</Badge> : <Badge variant="secondary">Registered</Badge>) },
          { header: "Status", accessor: (c) => <StatusBadge status={c.status} /> },
        ]}
        rowActions={(c) => <Button variant="ghost" size="icon" asChild><Link href={`/customers/${c.id}`}><Eye className="h-4 w-4" /></Link></Button>}
      />
    </div>
  );
}
