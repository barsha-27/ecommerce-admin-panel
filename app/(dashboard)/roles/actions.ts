"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createRole(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/roles", { name: formData.get("name") });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create role." };
  }
  revalidatePath("/roles");
  redirect("/roles");
}

export async function deleteRole(id: number) {
  try {
    await apiDelete(`/roles/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete role." };
  }
  revalidatePath("/roles");
}
