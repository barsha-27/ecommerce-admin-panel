"use server";

import { revalidatePath } from "next/cache";
import { apiPost, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function adjustStock(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  const delta = Number(formData.get("quantity_delta"));
  const reason = String(formData.get("reason") ?? "");

  if (!delta) return { error: "Quantity delta cannot be zero." };
  if (!reason.trim()) return { error: "A reason is required for every stock adjustment." };

  try {
    await apiPost(`/inventory/${id}/adjust`, { quantity_delta: delta, reason });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to adjust stock." };
  }
  revalidatePath("/inventory");
  return {};
}
