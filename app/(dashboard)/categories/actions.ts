"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiPut, apiDelete, ApiError } from "@/lib/api";

export interface FormState {
  error?: string;
}

export async function createCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/categories", {
      name: formData.get("name"),
      parent_id: formData.get("parent_id") || null,
      description: formData.get("description") || null,
      is_active: formData.get("is_active") === "on",
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create category." };
  }
  revalidatePath("/categories");
  redirect("/categories");
}

export async function updateCategory(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut(`/categories/${id}`, {
      name: formData.get("name"),
      parent_id: formData.get("parent_id") || null,
      description: formData.get("description") || null,
      is_active: formData.get("is_active") === "on",
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to update category." };
  }
  revalidatePath("/categories");
  redirect("/categories");
}

export async function deleteCategory(id: number) {
  try {
    await apiDelete(`/categories/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete category." };
  }
  revalidatePath("/categories");
}
