"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createPurchase(_prev: FormState, formData: FormData): Promise<FormState> {
  const productIds = formData.getAll("product_id");
  const quantities = formData.getAll("quantity");
  const unitCosts = formData.getAll("unit_cost");

  const items = productIds
    .map((id, i) => ({
      product_id: Number(id),
      quantity: Number(quantities[i]),
      unit_cost: Number(unitCosts[i]),
    }))
    .filter((i) => i.product_id && i.quantity > 0);

  if (items.length === 0) {
    return { error: "Add at least one line item." };
  }

  try {
    await apiPost("/purchases", {
      supplier_id: Number(formData.get("supplier_id")),
      notes: formData.get("notes") || null,
      items,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create purchase." };
  }
  revalidatePath("/purchases");
  redirect("/purchases");
}

export async function confirmPurchase(id: number, warehouseId: number) {
  try {
    await apiPost(`/purchases/${id}/confirm`, { warehouse_id: warehouseId });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to confirm purchase." };
  }
  revalidatePath(`/purchases/${id}`);
  revalidatePath("/purchases");
}

export async function cancelPurchase(id: number) {
  try {
    await apiPost(`/purchases/${id}/cancel`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to cancel purchase." };
  }
  revalidatePath(`/purchases/${id}`);
  revalidatePath("/purchases");
}

export async function recordPurchasePayment(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost(`/purchases/${id}/payments`, {
      payment_method: formData.get("payment_method"),
      amount: Number(formData.get("amount")),
      reference: formData.get("reference") || null,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to record payment." };
  }
  revalidatePath(`/purchases/${id}`);
  return {};
}
