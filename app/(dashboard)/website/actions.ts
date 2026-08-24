"use server";

import { revalidatePath } from "next/cache";
import { apiPut, apiPost, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function updateWebsiteSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut("/website/settings", {
      contact_email: formData.get("contact_email") || null,
      contact_phone: formData.get("contact_phone") || null,
      footer_text: formData.get("footer_text") || null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to update settings." };
  }
  revalidatePath("/website");
  return {};
}

export async function createSlider(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/website/sliders", {
      title: formData.get("title") || null,
      image_path: formData.get("image_path"),
      target_url: formData.get("target_url") || null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create slider." };
  }
  revalidatePath("/website");
  return {};
}

export async function deleteSlider(id: number) {
  try {
    await apiDelete(`/website/sliders/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete slider." };
  }
  revalidatePath("/website");
}
