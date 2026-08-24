import Link from "next/link";
import { Plus } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteCoupon } from "@/app/(dashboard)/coupons/actions";
import type { Coupon } from "@/lib/types";

export default async function CouponsPage() {
  const coupons = await apiGet<Coupon[]>("/coupons");
  return (
    <div>
      <PageHeader
        title="Coupons"
        description="Customer-entered codes for a discount at checkout."
        actions={<Button asChild><Link href="/coupons/new"><Plus className="h-4 w-4" /> New Coupon</Link></Button>}
      />
      <DataTable
        rows={coupons}
        emptyTitle="No coupons yet"
        columns={[
          { header: "Code", accessor: (c) => <span className="font-mono font-medium">{c.code}</span> },
          { header: "Value", accessor: (c) => (c.type === "percentage" ? `${c.value}%` : `$${c.value}`) },
          { header: "Min order", accessor: (c) => c.min_order_amount ?? "—" },
          { header: "Usage limit", accessor: (c) => c.usage_limit ?? "Unlimited" },
          { header: "Status", accessor: (c) => <StatusBadge status={c.is_active ? "active" : "inactive"} /> },
        ]}
        rowActions={(c) => <ConfirmDeleteButton itemLabel={c.code} action={deleteCoupon.bind(null, c.id)} />}
      />
    </div>
  );
}
