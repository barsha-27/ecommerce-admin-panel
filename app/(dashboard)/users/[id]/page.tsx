import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserDetailClient } from "@/app/(dashboard)/users/[id]/user-detail-client";
import type { User } from "@/lib/types";

export default async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await apiGet<User>(`/users/${id}`);
  return (
    <div>
      <PageHeader title={user.name} description={user.email} actions={<StatusBadge status={user.status} />} />
      <UserDetailClient user={user} />
    </div>
  );
}
