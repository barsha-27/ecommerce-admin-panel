import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { apiGet } from "@/lib/api";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { ConfirmDeleteButton } from "@/components/shared/confirm-delete-button";
import { deleteCategory } from "@/app/(dashboard)/categories/actions";
import type { Category } from "@/lib/types";

function flatten(categories: Category[], depth = 0): Array<Category & { depth: number }> {
  return categories.flatMap((c) => [
    { ...c, depth },
    ...(c.children ? flatten(c.children, depth + 1) : []),
  ]);
}

export default async function CategoriesPage() {
  const categories = await apiGet<Category[]>("/categories");
  const rows = flatten(categories);

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Organize products into a browsable, nested category tree."
        actions={
          <Button asChild>
            <Link href="/categories/new"><Plus className="h-4 w-4" /> New Category</Link>
          </Button>
        }
      />

      <DataTable
        rows={rows}
        emptyTitle="No categories yet"
        emptyDescription="Create your first category to start organizing products."
        columns={[
          {
            header: "Name",
            accessor: (c) => (
              <span style={{ paddingLeft: `${c.depth * 1.25}rem` }} className="font-medium">
                {c.depth > 0 && "— "}
                {c.name}
              </span>
            ),
          },
          { header: "Slug", accessor: (c) => <span className="text-muted-foreground">{c.slug}</span> },
          { header: "Status", accessor: (c) => <StatusBadge status={c.is_active ? "active" : "inactive"} /> },
        ]}
        rowActions={(c) => (
          <>
            <Button variant="ghost" size="icon" asChild>
              <Link href={`/categories/${c.id}/edit`}><Pencil className="h-4 w-4" /></Link>
            </Button>
            <ConfirmDeleteButton itemLabel={c.name} action={deleteCategory.bind(null, c.id)} />
          </>
        )}
      />
    </div>
  );
}
