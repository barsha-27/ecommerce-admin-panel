"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiPost, apiPut, apiDelete, ApiError } from "@/lib/api";

export interface FormState { error?: string }

function payloadFrom(formData: FormData) {
  return {
    category_id: Number(formData.get("category_id")),
    brand_id: formData.get("brand_id") ? Number(formData.get("brand_id")) : null,
    name: formData.get("name"),
    sku: formData.get("sku"),
    description: formData.get("description") || null,
    purchase_price: Number(formData.get("purchase_price")),
    selling_price: Number(formData.get("selling_price")),
    meta_title: formData.get("meta_title") || null,
    meta_description: formData.get("meta_description") || null,
  };
}

export async function createProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/products", payloadFrom(formData));
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to create product." };
  }
  revalidatePath("/products");
  redirect("/products");
}

export async function updateProduct(id: number, _prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPut(`/products/${id}`, payloadFrom(formData));
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to update product." };
  }
  revalidatePath("/products");
  redirect("/products");
}

export async function deleteProduct(id: number) {
  try {
    await apiDelete(`/products/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete product." };
  }
  revalidatePath("/products");
}

export async function publishProduct(id: number) {
  try {
    await apiPost(`/products/${id}/publish`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to publish product." };
  }
  revalidatePath("/products");
}

export async function archiveProduct(id: number) {
  try {
    await apiPost(`/products/${id}/archive`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to archive product." };
  }
  revalidatePath("/products");
}
