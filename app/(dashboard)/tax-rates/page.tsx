import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { NewTaxRateForm } from "@/app/(dashboard)/tax-rates/new-tax-rate-form";
import { deleteTaxRate } from "@/app/(dashboard)/tax-rates/actions";
import type { TaxRate } from "@/lib/types";

export default async function TaxRatesPage() {
  const rates = await apiGet<TaxRate[]>("/tax-rates");
  return (
    <div>
      <PageHeader title="Tax Rates" description="Resolved by destination — most specific state-level rate wins over country-wide." />
      <NewTaxRateForm />
      <DataTable
        rows={rates}
        emptyTitle="No tax rates configured"
        emptyDescription="Without a matching rate, the global default from Settings applies."
        columns={[
          { header: "Name", accessor: (r) => <span className="font-medium">{r.name}</span> },
          { header: "Country", accessor: (r) => r.country_code },
          { header: "State", accessor: (r) => r.state ?? "All states" },
          { header: "Rate", accessor: (r) => `${r.rate_percentage}%` },
          { header: "Status", accessor: (r) => <StatusBadge status={r.is_active ? "active" : "inactive"} /> },
        ]}
        rowActions={(r) => <ConfirmDeleteButton itemLabel={r.name} action={deleteTaxRate.bind(null, r.id)} />}
      />
    </div>
  );
}
