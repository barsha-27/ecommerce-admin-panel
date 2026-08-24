import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { NewLanguageForm } from "@/app/(dashboard)/languages/new-language-form";
import type { Language } from "@/lib/types";

export default async function LanguagesPage() {
  const languages = await apiGet<Language[]>("/languages");
  return (
    <div>
      <PageHeader title="Languages" description="Storefront languages. Product/category content can be translated per language." />
      <NewLanguageForm />
      <div className="mt-4">
        <DataTable
          rows={languages}
          emptyTitle="No languages yet"
          columns={[
            { header: "Code", accessor: (l) => <span className="font-mono">{l.code}</span> },
            { header: "Name", accessor: (l) => l.name },
            { header: "Default", accessor: (l) => (l.is_default ? <Badge>Default</Badge> : "—") },
          ]}
        />
      </div>
    </div>
  );
}
