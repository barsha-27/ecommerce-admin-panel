import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { SettingForm } from "@/app/(dashboard)/settings/setting-form";

interface Setting { id: number; key: string; value: string; value_type: string }

export default async function SettingsPage() {
  const settings = await apiGet<Setting[]>("/settings");
  return (
    <div>
      <PageHeader title="Settings" description="Global key-value configuration, e.g. default_tax_rate_percentage." />
      <SettingForm />
      <div className="mt-4">
        <DataTable
          rows={settings}
          emptyTitle="No settings configured yet"
          columns={[
            { header: "Key", accessor: (s) => <span className="font-mono text-sm">{s.key}</span> },
            { header: "Value", accessor: (s) => s.value },
            { header: "Type", accessor: (s) => s.value_type },
          ]}
        />
      </div>
    </div>
  );
}
