"use server";

import { revalidatePath } from "next/cache";
import { apiPut, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function upsertSetting(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut("/settings", {
      key: formData.get("key"),
      value: formData.get("value"),
      value_type: formData.get("value_type") || "string",
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to save setting." };
  }
  revalidatePath("/settings");
  return {};
}
