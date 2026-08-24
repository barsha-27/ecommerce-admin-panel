import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { CategoryForm } from "@/app/(dashboard)/categories/category-form";
import { createCategory } from "@/app/(dashboard)/categories/actions";
import type { Category } from "@/lib/types";

export default async function NewCategoryPage() {
  const categories = await apiGet<Category[]>("/categories");
  return (
    <div>
      <PageHeader title="New Category" />
      <CategoryForm action={createCategory} categories={categories} />
    </div>
  );
}
