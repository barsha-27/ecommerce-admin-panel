import { PageHeader } from "@/components/shared/page-header";
import { SupplierForm } from "@/app/(dashboard)/suppliers/supplier-form";
import { createSupplier } from "@/app/(dashboard)/suppliers/actions";

export default function NewSupplierPage() {
  return (
    <div>
      <PageHeader title="New Supplier" />
      <SupplierForm action={createSupplier} />
    </div>
  );
}
