"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiPut, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createBrand(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/brands", {
      name: formData.get("name"),
      description: formData.get("description") || null,
      is_active: formData.get("is_active") === "on",
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create brand." };
  }
  revalidatePath("/brands");
  redirect("/brands");
}

export async function updateBrand(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut(`/brands/${id}`, {
      name: formData.get("name"),
      description: formData.get("description") || null,
      is_active: formData.get("is_active") === "on",
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to update brand." };
  }
  revalidatePath("/brands");
  redirect("/brands");
}

export async function deleteBrand(id: number) {
  try {
    await apiDelete(`/brands/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete brand." };
  }
  revalidatePath("/brands");
}
