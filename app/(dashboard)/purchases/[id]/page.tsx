import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { formatCurrency } from "@/lib/utils";
import { PurchaseActionsPanel } from "@/app/(dashboard)/purchases/purchase-actions-panel";

interface PurchaseDetail {
  id: number;
  reference_no: string;
  status: string;
  total_amount: string;
  paid_amount: string;
  items: Array<{ product_id: number; product_variant_id: number | null; quantity: number; unit_cost: string; subtotal: string }>;
}

export default async function PurchaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const purchase = await apiGet<PurchaseDetail>(`/purchases/${id}`);

  return (
    <div>
      <PageHeader
        title={purchase.reference_no}
        description={`Total ${formatCurrency(purchase.total_amount)} · Paid ${formatCurrency(purchase.paid_amount)}`}
        actions={<StatusBadge status={purchase.status} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Line Items</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <DataTable
                rows={purchase.items.map((it, i) => ({ id: i, ...it }))}
                columns={[
                  { header: "Product ID", accessor: (i) => i.product_id },
                  { header: "Variant", accessor: (i) => i.product_variant_id ?? "—" },
                  { header: "Qty", accessor: (i) => i.quantity },
                  { header: "Unit cost", accessor: (i) => formatCurrency(i.unit_cost) },
                  { header: "Subtotal", accessor: (i) => formatCurrency(i.subtotal) },
                ]}
              />
            </CardContent>
          </Card>
        </div>
        <div>
          <PurchaseActionsPanel purchase={purchase as any} />
        </div>
      </div>
    </div>
  );
}
