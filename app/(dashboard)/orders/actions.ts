"use server";

import { revalidatePath } from "next/cache";
import { apiPost, ApiError } from "@/lib/api";

export interface FormState { error?: string }

async function runOrderAction(id: number, path: string, body?: unknown) {
  try {
    await apiPost(`/orders/${id}${path}`, body);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Action failed." };
  }
  revalidatePath(`/orders/${id}`);
  revalidatePath("/orders");
  revalidatePath("/dashboard");
}

export const confirmOrder = (id: number) => runOrderAction(id, "/confirm");
export const processOrder = (id: number) => runOrderAction(id, "/process");
export const deliverOrder = (id: number) => runOrderAction(id, "/deliver");

export async function shipOrder(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  const result = await runOrderAction(id, "/ship", {
    courier_name: formData.get("courier_name"),
    tracking_number: formData.get("tracking_number") || null,
  });
  return result ?? {};
}

export async function cancelOrder(id: number, reason?: string) {
  return runOrderAction(id, "/cancel", { reason: reason ?? null });
}

export async function initiatePayment(orderId: number, paymentMethodId: number) {
  try {
    await apiPost(`/orders/${orderId}/payments`, { payment_method_id: paymentMethodId });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to initiate payment." };
  }
  revalidatePath(`/orders/${orderId}`);
}
