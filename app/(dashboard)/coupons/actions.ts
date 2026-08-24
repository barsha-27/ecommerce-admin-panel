"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createCoupon(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/coupons", {
      code: formData.get("code"),
      type: formData.get("type"),
      value: Number(formData.get("value")),
      min_order_amount: formData.get("min_order_amount") ? Number(formData.get("min_order_amount")) : null,
      max_discount_amount: formData.get("max_discount_amount") ? Number(formData.get("max_discount_amount")) : null,
      usage_limit: formData.get("usage_limit") ? Number(formData.get("usage_limit")) : null,
      usage_limit_per_customer: formData.get("usage_limit_per_customer") ? Number(formData.get("usage_limit_per_customer")) : null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create coupon." };
  }
  revalidatePath("/coupons");
  redirect("/coupons");
}

export async function deleteCoupon(id: number) {
  try {
    await apiDelete(`/coupons/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete coupon." };
  }
  revalidatePath("/coupons");
}
