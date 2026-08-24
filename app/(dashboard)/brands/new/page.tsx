import { PageHeader } from "@/components/shared/page-header";
import { BrandForm } from "@/app/(dashboard)/brands/brand-form";
import { createBrand } from "@/app/(dashboard)/brands/actions";

export default function NewBrandPage() {
  return (
    <div>
      <PageHeader title="New Brand" />
      <BrandForm action={createBrand} />
    </div>
  );
}
