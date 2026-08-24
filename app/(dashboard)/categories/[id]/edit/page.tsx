import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { CategoryForm } from "@/app/(dashboard)/categories/category-form";
import { updateCategory } from "@/app/(dashboard)/categories/actions";
import type { Category } from "@/lib/types";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [category, categories] = await Promise.all([
    apiGet<Category>(`/categories/${id}`),
    apiGet<Category[]>("/categories"),
  ]);

  return (
    <div>
      <PageHeader title={`Edit ${category.name}`} />
      <CategoryForm action={updateCategory.bind(null, category.id)} category={category} categories={categories} />
    </div>
  );
}
