import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { WebsiteSettingsForm, NewSliderForm } from "@/app/(dashboard)/website/website-forms";
import { deleteSlider } from "@/app/(dashboard)/website/actions";

export default async function WebsitePage() {
  const website = await apiGet<any>("/website");

  return (
    <div className="space-y-6">
      <PageHeader title="Website / CMS" description="Storefront presentation content — separate from catalog data." />

      <div>
        <p className="mb-2 text-sm font-medium">Site settings</p>
        <WebsiteSettingsForm settings={website.settings} />
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Homepage sliders</p>
        <NewSliderForm />
        <div className="mt-3">
          <DataTable
            rows={website.sliders ?? []}
            emptyTitle="No sliders yet"
            columns={[
              { header: "Title", accessor: (s: any) => s.title ?? "—" },
              { header: "Image", accessor: (s: any) => <span className="text-muted-foreground">{s.image_path}</span> },
              { header: "Status", accessor: (s: any) => <StatusBadge status={s.is_active ? "active" : "inactive"} /> },
            ]}
            rowActions={(s: any) => <ConfirmDeleteButton itemLabel={s.title ?? "this slider"} action={deleteSlider.bind(null, s.id)} />}
          />
        </div>
      </div>
    </div>
  );
}
