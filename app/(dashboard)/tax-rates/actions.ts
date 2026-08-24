"use server";

import { revalidatePath } from "next/cache";
import { apiPost, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createTaxRate(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/tax-rates", {
      name: formData.get("name"),
      country_code: formData.get("country_code"),
      state: formData.get("state") || null,
      rate_percentage: Number(formData.get("rate_percentage")),
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create tax rate." };
  }
  revalidatePath("/tax-rates");
  return {};
}

export async function deleteTaxRate(id: number) {
  try {
    await apiDelete(`/tax-rates/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete tax rate." };
  }
  revalidatePath("/tax-rates");
}
