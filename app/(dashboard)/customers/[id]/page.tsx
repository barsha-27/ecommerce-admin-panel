import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { CustomerDetailClient } from "@/app/(dashboard)/customers/[id]/customer-detail-client";
import type { Customer } from "@/lib/types";

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = await apiGet<Customer>(`/customers/${id}`);
  return (
    <div>
      <PageHeader title={customer.full_name} actions={<StatusBadge status={customer.status} />} />
      <CustomerDetailClient customer={customer} />
    </div>
  );
}
