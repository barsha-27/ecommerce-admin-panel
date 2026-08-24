"use server";

import { revalidatePath } from "next/cache";
import { apiPost, ApiError } from "@/lib/api";

export async function refundPayment(id: number) {
  try {
    await apiPost(`/payments/${id}/refund`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to refund payment." };
  }
  revalidatePath("/payments");
}
