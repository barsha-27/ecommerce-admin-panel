import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { formatCurrency } from "@/lib/utils";
import { OrderActionsPanel } from "@/app/(dashboard)/orders/order-actions-panel";
import type { Order } from "@/lib/types";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await apiGet<Order>(`/orders/${id}`);

  return (
    <div>
      <PageHeader
        title={order.order_number}
        description={`Placed via ${order.source}`}
        actions={
          <div className="flex gap-2">
            <StatusBadge status={order.status} />
            <StatusBadge status={order.payment_status} />
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Items</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <DataTable
                rows={(order.items ?? []).map((it, i) => ({ id: i, ...it }))}
                columns={[
                  { header: "Product", accessor: (i) => i.product_name },
                  { header: "SKU", accessor: (i) => <span className="text-muted-foreground">{i.sku}</span> },
                  { header: "Unit price", accessor: (i) => formatCurrency(i.unit_price) },
                  { header: "Qty", accessor: (i) => i.quantity },
                  { header: "Total", accessor: (i) => formatCurrency(i.total) },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Totals</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-2 pt-0 text-sm sm:grid-cols-4">
              <div><p className="text-muted-foreground">Subtotal</p><p className="font-medium">{formatCurrency(order.subtotal)}</p></div>
              <div><p className="text-muted-foreground">Discount</p><p className="font-medium">−{formatCurrency(order.discount_amount)}</p></div>
              <div><p className="text-muted-foreground">Shipping</p><p className="font-medium">{formatCurrency(order.shipping_cost)}</p></div>
              <div><p className="text-muted-foreground">Tax</p><p className="font-medium">{formatCurrency(order.tax_amount)}</p></div>
              <div className="col-span-2 sm:col-span-4 border-t pt-2 sm:col-start-1">
                <p className="text-muted-foreground">Grand total</p>
                <p className="text-lg font-semibold">{formatCurrency(order.grand_total)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <OrderActionsPanel order={order} />
        </div>
      </div>
    </div>
  );
}
