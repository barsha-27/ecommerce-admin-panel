"use server";

import { revalidatePath } from "next/cache";
import { apiPost, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createLanguage(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/languages", {
      code: formData.get("code"),
      name: formData.get("name"),
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to add language." };
  }
  revalidatePath("/languages");
  return {};
}
