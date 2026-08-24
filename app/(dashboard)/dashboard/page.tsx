import Link from "next/link";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { DashboardData } from "@/lib/types";

export default async function DashboardPage() {
  const data = await apiGet<DashboardData>("/dashboard");

  const summaryCards = [
    { label: "Today's Sales", value: formatCurrency(data.summary.todays_sales) },
    { label: "Monthly Sales", value: formatCurrency(data.summary.monthly_sales) },
    { label: "Total Orders", value: data.summary.total_orders },
    { label: "Pending Orders", value: data.summary.pending_orders },
    { label: "Completed Orders", value: data.summary.completed_orders },
    { label: "Total Customers", value: data.summary.total_customers },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="A snapshot of how the store is doing right now." />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {summaryCards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="pb-1">
              <CardTitle>{c.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight">{c.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {data.low_stock.length === 0 ? (
              <p className="text-sm text-muted-foreground">Everything is well stocked.</p>
            ) : (
              <ul className="space-y-2">
                {data.low_stock.slice(0, 8).map((item) => (
                  <li key={item.id} className="flex items-center justify-between text-sm">
                    <span>Product #{item.product_id}{item.product_variant_id ? ` · Variant #${item.product_variant_id}` : ""}</span>
                    <span className="font-medium text-warning">{item.available_quantity} left</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {data.top_products.length === 0 ? (
              <p className="text-sm text-muted-foreground">No sales data yet.</p>
            ) : (
              <ul className="space-y-2">
                {data.top_products.slice(0, 8).map((p, i) => (
                  <li key={i} className="flex items-center justify-between text-sm">
                    <span>{p.product_name}</span>
                    <span className="text-muted-foreground">{p.units_sold} sold · {formatCurrency(p.revenue)}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <DataTable
            rows={data.recent_orders}
            emptyTitle="No orders yet"
            columns={[
              {
                header: "Order #",
                accessor: (o) => (
                  <Link href={`/orders/${o.id}`} className="font-medium text-primary hover:underline">
                    {o.order_number}
                  </Link>
                ),
              },
              { header: "Status", accessor: (o) => <StatusBadge status={o.status} /> },
              { header: "Payment", accessor: (o) => <StatusBadge status={o.payment_status} /> },
              { header: "Total", accessor: (o) => formatCurrency(o.grand_total) },
              { header: "Placed", accessor: (o) => formatDate(o.created_at) },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}
