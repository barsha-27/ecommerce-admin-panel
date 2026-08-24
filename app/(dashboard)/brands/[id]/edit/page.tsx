import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { BrandForm } from "@/app/(dashboard)/brands/brand-form";
import { updateBrand } from "@/app/(dashboard)/brands/actions";
import type { Brand } from "@/lib/types";

export default async function EditBrandPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const brand = await apiGet<Brand>(`/brands/${id}`);
  return (
    <div>
      <PageHeader title={`Edit ${brand.name}`} />
      <BrandForm action={updateBrand.bind(null, brand.id)} brand={brand} />
    </div>
  );
}
