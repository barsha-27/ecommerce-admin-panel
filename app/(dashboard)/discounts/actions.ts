"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createDiscount(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/discounts", {
      name: formData.get("name"),
      type: formData.get("type"),
      value: Number(formData.get("value")),
      applies_to: formData.get("applies_to"),
      reference_id: formData.get("reference_id") ? Number(formData.get("reference_id")) : null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create discount." };
  }
  revalidatePath("/discounts");
  redirect("/discounts");
}

export async function deleteDiscount(id: number) {
  try {
    await apiDelete(`/discounts/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete discount." };
  }
  revalidatePath("/discounts");
}
