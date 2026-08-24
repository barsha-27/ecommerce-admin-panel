"use server";

import { revalidatePath } from "next/cache";
import { apiPost, apiPut, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function activateUser(id: number) {
  try {
    await apiPost(`/users/${id}/activate`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to activate user." };
  }
  revalidatePath("/users");
  revalidatePath(`/users/${id}`);
}

export async function deactivateUser(id: number) {
  try {
    await apiPost(`/users/${id}/deactivate`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to deactivate user." };
  }
  revalidatePath("/users");
  revalidatePath(`/users/${id}`);
}

export async function assignRoles(id: number, roleIds: number[]) {
  try {
    await apiPost(`/users/${id}/roles`, { role_ids: roleIds });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to assign roles." };
  }
  revalidatePath(`/users/${id}`);
}
