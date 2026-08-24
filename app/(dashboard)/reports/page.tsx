import Link from "next/link";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const { from, to } = await searchParams;
  const qs = new URLSearchParams();
  if (from) qs.set("from", from);
  if (to) qs.set("to", to);
  const query = qs.toString() ? `?${qs}` : "";

  const [profit, sales] = await Promise.all([
    apiGet<{ revenue: string; cost: string; profit: string; margin_percentage: string }>(`/reports/profit${query}`),
    apiGet<Array<{ date: string; order_count: number; total_sales: string }>>(`/reports/sales${query}`),
  ]);

  return (
    <div>
      <PageHeader
        title="Reports"
        description="Sales, profit, purchases, inventory, stock movements, and payments — computed from historical data."
        actions={<Button variant="outline" asChild><Link href="/reports/exports">Queued Exports</Link></Button>}
      />

      <form className="mb-6 flex flex-wrap items-end gap-2" action="/reports">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">From</label>
          <input type="date" name="from" defaultValue={from} className="flex h-9 rounded-md border border-input bg-background px-3 text-sm shadow-sm" />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">To</label>
          <input type="date" name="to" defaultValue={to} className="flex h-9 rounded-md border border-input bg-background px-3 text-sm shadow-sm" />
        </div>
        <Button type="submit" variant="secondary">Apply</Button>
      </form>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card><CardHeader className="pb-1"><CardTitle>Revenue</CardTitle></CardHeader><CardContent><p className="text-xl font-semibold">{formatCurrency(profit.revenue)}</p></CardContent></Card>
        <Card><CardHeader className="pb-1"><CardTitle>Cost</CardTitle></CardHeader><CardContent><p className="text-xl font-semibold">{formatCurrency(profit.cost)}</p></CardContent></Card>
        <Card><CardHeader className="pb-1"><CardTitle>Profit</CardTitle></CardHeader><CardContent><p className="text-xl font-semibold text-success">{formatCurrency(profit.profit)}</p></CardContent></Card>
        <Card><CardHeader className="pb-1"><CardTitle>Margin</CardTitle></CardHeader><CardContent><p className="text-xl font-semibold">{profit.margin_percentage}%</p></CardContent></Card>
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle>Sales by Day</CardTitle></CardHeader>
        <CardContent className="pt-0">
          {sales.length === 0 ? (
            <p className="text-sm text-muted-foreground">No sales in this range.</p>
          ) : (
            <ul className="space-y-1.5 text-sm">
              {sales.map((row) => (
                <li key={row.date} className="flex items-center justify-between border-b py-1.5 last:border-0">
                  <span>{row.date}</span>
                  <span className="text-muted-foreground">{row.order_count} orders</span>
                  <span className="font-medium">{formatCurrency(row.total_sales)}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
