import Link from "next/link";
import { Eye } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Order, PaginatedData } from "@/lib/types";

const STATUSES = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned"];

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const result = await apiGet<PaginatedData<Order>>(`/orders${status ? `?status=${status}` : ""}`);

  return (
    <div>
      <PageHeader title="Orders" description="All orders placed on the storefront or created by staff." />

      <div className="mb-4 flex flex-wrap gap-2">
        <Link href="/orders">
          <Button variant={!status ? "default" : "outline"} size="sm">All</Button>
        </Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/orders?status=${s}`}>
            <Button variant={status === s ? "default" : "outline"} size="sm" className="capitalize">{s}</Button>
          </Link>
        ))}
      </div>

      <DataTable
        rows={result.data}
        emptyTitle="No orders found"
        columns={[
          { header: "Order #", accessor: (o) => <Link href={`/orders/${o.id}`} className="font-medium text-primary hover:underline">{o.order_number}</Link> },
          { header: "Source", accessor: (o) => <span className="capitalize text-muted-foreground">{o.source}</span> },
          { header: "Status", accessor: (o) => <StatusBadge status={o.status} /> },
          { header: "Payment", accessor: (o) => <StatusBadge status={o.payment_status} /> },
          { header: "Total", accessor: (o) => formatCurrency(o.grand_total) },
          { header: "Placed", accessor: (o) => formatDate(o.created_at) },
        ]}
        rowActions={(o) => <Button variant="ghost" size="icon" asChild><Link href={`/orders/${o.id}`}><Eye className="h-4 w-4" /></Link></Button>}
      />
    </div>
  );
}
