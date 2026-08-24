import Link from "next/link";
import { Plus } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteRole } from "@/app/(dashboard)/roles/actions";
import type { Role } from "@/lib/types";

export default async function RolesPage() {
  const roles = await apiGet<Role[]>("/roles");
  return (
    <div>
      <PageHeader
        title="Roles"
        description="Permission bundles assigned to staff users."
        actions={<Button asChild><Link href="/roles/new"><Plus className="h-4 w-4" /> New Role</Link></Button>}
      />
      <DataTable
        rows={roles}
        emptyTitle="No roles yet"
        columns={[
          { header: "Name", accessor: (r) => <span className="font-medium">{r.name}</span> },
          { header: "Slug", accessor: (r) => <span className="text-muted-foreground">{r.slug}</span> },
          { header: "Permissions", accessor: (r) => (r.permissions ?? []).length },
          { header: "Status", accessor: (r) => <StatusBadge status={r.status} /> },
        ]}
        rowActions={(r) => <ConfirmDeleteButton itemLabel={r.name} action={deleteRole.bind(null, r.id)} />}
      />
    </div>
  );
}
