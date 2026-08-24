import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { ProductForm } from "@/app/(dashboard)/products/product-form";
import { createProduct } from "@/app/(dashboard)/products/actions";
import type { Category, Brand } from "@/lib/types";
import { flattenCategories } from "@/lib/utils";

export default async function NewProductPage() {
  const [categories, brands] = await Promise.all([
    apiGet<Category[]>("/categories"),
    apiGet<Brand[]>("/brands"),
  ]);
  return (
    <div>
      <PageHeader title="New Product" />
      <ProductForm action={createProduct} categories={flattenCategories(categories)} brands={brands} />
    </div>
  );
}
