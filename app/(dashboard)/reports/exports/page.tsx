import { PageHeader } from "@/components/shared/page-header";
import { NewExportForm } from "@/app/(dashboard)/reports/exports/new-export-form";
import { EmptyState } from "@/components/shared/empty-state";

// The backend queues exports asynchronously (GenerateReportExportJob) and
// exposes GET /reports/export/{id} to poll a single export's status.
// A "list all my exports" index isn't exposed yet — after queuing, note
// the returned ID and check /reports/export/{id} for its status, or add
// a GET /reports/export index endpoint to the backend for a full history view.
export default function ReportExportsPage() {
  return (
    <div>
      <PageHeader title="Report Exports" description="Queue a report for background generation, then check its status." />
      <NewExportForm />
      <div className="mt-6">
        <EmptyState
          title="Export history isn't listable yet"
          description="After queuing an export, its ID is returned by the API. A GET /reports/export index endpoint can be added to the backend for a full history table here."
        />
      </div>
    </div>
  );
}
