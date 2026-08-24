import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { ProductForm } from "@/app/(dashboard)/products/product-form";
import { updateProduct } from "@/app/(dashboard)/products/actions";
import type { Product, Category, Brand } from "@/lib/types";
import { flattenCategories } from "@/lib/utils";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories, brands] = await Promise.all([
    apiGet<Product>(`/products/${id}`),
    apiGet<Category[]>("/categories"),
    apiGet<Brand[]>("/brands"),
  ]);
  return (
    <div>
      <PageHeader title={`Edit ${product.name}`} />
      <ProductForm action={updateProduct.bind(null, product.id)} product={product} categories={flattenCategories(categories)} brands={brands} />
    </div>
  );
}
