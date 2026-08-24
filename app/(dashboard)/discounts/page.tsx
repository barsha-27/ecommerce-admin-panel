import Link from "next/link";
import { Plus } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteDiscount } from "@/app/(dashboard)/discounts/actions";
import { titleCase } from "@/lib/utils";
import type { Discount } from "@/lib/types";

export default async function DiscountsPage() {
  const discounts = await apiGet<Discount[]>("/discounts");
  return (
    <div>
      <PageHeader
        title="Discounts"
        description="Automatic discounts applied to matching products at checkout — no code required."
        actions={<Button asChild><Link href="/discounts/new"><Plus className="h-4 w-4" /> New Discount</Link></Button>}
      />
      <DataTable
        rows={discounts}
        emptyTitle="No discounts yet"
        columns={[
          { header: "Name", accessor: (d) => <span className="font-medium">{d.name}</span> },
          { header: "Value", accessor: (d) => (d.type === "percentage" ? `${d.value}%` : `$${d.value}`) },
          { header: "Applies to", accessor: (d) => titleCase(d.applies_to) },
          { header: "Status", accessor: (d) => <StatusBadge status={d.is_active ? "active" : "inactive"} /> },
        ]}
        rowActions={(d) => <ConfirmDeleteButton itemLabel={d.name} action={deleteDiscount.bind(null, d.id)} />}
      />
    </div>
  );
}
