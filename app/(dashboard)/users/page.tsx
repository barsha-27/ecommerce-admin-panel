import Link from "next/link";
import { Eye } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import type { User, PaginatedData } from "@/lib/types";

export default async function UsersPage() {
  const result = await apiGet<PaginatedData<User>>("/users");
  return (
    <div>
      <PageHeader title="Users" description="Staff and customer login accounts." />
      <DataTable
        rows={result.data}
        emptyTitle="No users yet"
        columns={[
          { header: "Name", accessor: (u) => <span className="font-medium">{u.name}</span> },
          { header: "Email", accessor: (u) => u.email },
          { header: "Roles", accessor: (u) => (u.roles ?? []).map((r) => r.name).join(", ") || "—" },
          { header: "Status", accessor: (u) => <StatusBadge status={u.status} /> },
        ]}
        rowActions={(u) => <Button variant="ghost" size="icon" asChild><Link href={`/users/${u.id}`}><Eye className="h-4 w-4" /></Link></Button>}
      />
    </div>
  );
}
