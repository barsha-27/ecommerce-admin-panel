"use server";

import { revalidatePath } from "next/cache";
import { apiPost, ApiError } from "@/lib/api";

export interface FormState { error?: string }

export async function queueReportExport(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await apiPost("/reports/export", {
      report_type: formData.get("report_type"),
      from: formData.get("from") || undefined,
      to: formData.get("to") || undefined,
    });
  } catch (err) {
    return { error: err instanceof ApiError ? err.message : "Failed to queue export." };
  }
  revalidatePath("/reports/exports");
  return {};
}
