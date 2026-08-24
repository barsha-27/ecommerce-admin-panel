"use server";

import { revalidatePath } from "next/cache";
import { apiPost, apiDelete, ApiError } from "@/lib/api";

export async function approveReview(id: number) {
  try {
    await apiPost(`/reviews/${id}/approve`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to approve review." };
  }
  revalidatePath("/reviews");
}

export async function rejectReview(id: number) {
  try {
    await apiPost(`/reviews/${id}/reject`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to reject review." };
  }
  revalidatePath("/reviews");
}

export async function deleteReview(id: number) {
  try {
    await apiDelete(`/reviews/${id}`);
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to delete review." };
  }
  revalidatePath("/reviews");
}
