import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { AdjustStockDialog } from "@/app/(dashboard)/inventory/adjust-stock-dialog";
import { Badge } from "@/components/ui/badge";
import type { InventoryRow, PaginatedData } from "@/lib/types";

export default async function InventoryPage() {
  const result = await apiGet<PaginatedData<InventoryRow>>("/inventory");

  return (
    <div>
      <PageHeader title="Inventory" description="Stock on hand across all warehouses. Every change here is transaction-safe and audit-logged." />
      <DataTable
        rows={result.data}
        emptyTitle="No inventory records yet"
        columns={[
          { header: "Product ID", accessor: (r) => r.product_id },
          { header: "Variant", accessor: (r) => r.product_variant_id ?? "—" },
          { header: "Warehouse ID", accessor: (r) => r.warehouse_id },
          { header: "On hand", accessor: (r) => r.quantity },
          { header: "Reserved", accessor: (r) => r.reserved_quantity },
          {
            header: "Available",
            accessor: (r) => (
              <Badge variant={r.available_quantity <= 10 ? "warning" : "secondary"}>{r.available_quantity}</Badge>
            ),
          },
        ]}
        rowActions={(r) => <AdjustStockDialog inventoryId={r.id} />}
      />
    </div>
  );
}
