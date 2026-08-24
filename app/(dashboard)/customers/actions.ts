"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiPut, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function createCustomer(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/customers", {
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create customer." };
  }
  revalidatePath("/customers");
  redirect("/customers");
}

export async function updateCustomer(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut(`/customers/${id}`, {
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      phone: formData.get("phone"),
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to update customer." };
  }
  revalidatePath(`/customers/${id}`);
  return {};
}

export async function blockCustomer(id: number) {
  try {
    await apiPost(`/customers/${id}/block`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to block customer." };
  }
  revalidatePath("/customers");
  revalidatePath(`/customers/${id}`);
}
