import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { SupplierForm } from "@/app/(dashboard)/suppliers/supplier-form";
import { updateSupplier } from "@/app/(dashboard)/suppliers/actions";
import type { Supplier } from "@/lib/types";

export default async function EditSupplierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supplier = await apiGet<Supplier>(`/suppliers/${id}`);
  return (
    <div>
      <PageHeader title={`Edit ${supplier.company_name}`} />
      <SupplierForm action={updateSupplier.bind(null, supplier.id)} supplier={supplier} />
    </div>
  );
}
