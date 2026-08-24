"use server";

import { redirect } from "next/navigation";
import { apiPost, ApiError } from "@/lib/api";
import { setSession } from "@/lib/session";

export interface LoginState {
  error?: string;
}

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/dashboard");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  try {
    const data = await apiPost<{ user: unknown; token: string }>(
      "/auth/login",
      { email, password, device_name: "admin-panel" },
      { auth: false },
    );

    await setSession(data.token, data.user);
  } catch (err) {
    if (err instanceof ApiError) {
      return { error: err.message };
    }
    return { error: "Could not reach the server. Please try again." };
  }

  redirect(next || "/dashboard");
}
