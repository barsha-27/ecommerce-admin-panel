import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { NewZoneForm, NewMethodForm } from "@/app/(dashboard)/shipping/shipping-forms";
import { deleteShippingMethod } from "@/app/(dashboard)/shipping/actions";
import { formatCurrency, titleCase } from "@/lib/utils";
import type { ShippingZone } from "@/lib/types";

export default async function ShippingPage() {
  const zones = await apiGet<ShippingZone[]>("/shipping/zones");
  const allMethods = zones.flatMap((z) => (z.methods ?? []).map((m) => ({ ...m, zoneName: z.name })));

  return (
    <div className="space-y-6">
      <PageHeader title="Shipping" description="Zones define where you ship; methods define how much it costs." />

      <div>
        <p className="mb-2 text-sm font-medium">Shipping zones</p>
        <NewZoneForm />
        <div className="mt-3">
          <DataTable
            rows={zones}
            emptyTitle="No zones yet"
            columns={[
              { header: "Name", accessor: (z) => <span className="font-medium">{z.name}</span> },
              { header: "Country", accessor: (z) => z.country_code },
              { header: "State", accessor: (z) => z.state ?? "All states" },
              { header: "Status", accessor: (z) => <StatusBadge status={z.is_active ? "active" : "inactive"} /> },
            ]}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Shipping methods</p>
        <NewMethodForm zones={zones} />
        <div className="mt-3">
          <DataTable
            rows={allMethods as any}
            emptyTitle="No methods yet"
            columns={[
              { header: "Zone", accessor: (m: any) => m.zoneName },
              { header: "Method", accessor: (m: any) => m.name },
              { header: "Type", accessor: (m: any) => titleCase(m.type) },
              { header: "Base cost", accessor: (m: any) => formatCurrency(m.base_cost) },
            ]}
            rowActions={(m: any) => <ConfirmDeleteButton itemLabel={m.name} action={deleteShippingMethod.bind(null, m.id)} />}
          />
        </div>
      </div>
    </div>
  );
}
