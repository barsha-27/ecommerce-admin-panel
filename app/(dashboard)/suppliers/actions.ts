"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiPut, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

function payloadFrom(formData: FormData) {
  return {
    company_name: formData.get("company_name"),
    contact_person: formData.get("contact_person") || null,
    email: formData.get("email") || null,
    phone: formData.get("phone"),
    tax_number: formData.get("tax_number") || null,
    notes: formData.get("notes") || null,
  };
}

export async function createSupplier(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/suppliers", payloadFrom(formData));
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create supplier." };
  }
  revalidatePath("/suppliers");
  redirect("/suppliers");
}

export async function updateSupplier(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut(`/suppliers/${id}`, payloadFrom(formData));
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to update supplier." };
  }
  revalidatePath("/suppliers");
  redirect("/suppliers");
}

export async function deleteSupplier(id: number) {
  try {
    await apiDelete(`/suppliers/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete supplier." };
  }
  revalidatePath("/suppliers");
}
