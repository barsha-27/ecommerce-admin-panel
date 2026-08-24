"use server";

import { revalidatePath } from "next/cache";
import { apiPost, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createShippingZone(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/shipping/zones", {
      name: formData.get("name"),
      country_code: formData.get("country_code"),
      state: formData.get("state") || null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create zone." };
  }
  revalidatePath("/shipping");
  return {};
}

export async function createShippingMethod(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/shipping/methods", {
      shipping_zone_id: Number(formData.get("shipping_zone_id")),
      name: formData.get("name"),
      type: formData.get("type"),
      base_cost: Number(formData.get("base_cost") || 0),
      min_order_for_free: formData.get("min_order_for_free") ? Number(formData.get("min_order_for_free")) : null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create method." };
  }
  revalidatePath("/shipping");
  return {};
}

export async function deleteShippingMethod(id: number) {
  try {
    await apiDelete(`/shipping/methods/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete method." };
  }
  revalidatePath("/shipping");
}
