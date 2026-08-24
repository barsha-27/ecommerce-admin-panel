import "server-only";
import { getToken } from "@/lib/session";

const API_BASE_URL = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors: Record<string, string[]> | null = null,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
  errors?: Record<string, string[]> | null;
};

/**
 * Central fetch wrapper used by every Server Component (reads) and every
 * Server Action (writes). Always runs on the server, so the Laravel API
 * base URL and the bearer token never reach the browser bundle.
 */
export async function apiFetch<T = any>(
  path: string,
  options: RequestInit & { auth?: boolean; cache?: RequestCache; revalidate?: number | false } = {},
): Promise<T> {
  const { auth = true, ...rest } = options;
  const token = auth ? await getToken() : undefined;

  const headers: HeadersInit = {
    Accept: "application/json",
    ...(rest.body && !(rest.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(rest.headers ?? {}),
  };

  const res = await fetch(`${API_BASE_URL}/api${path}`, {
    ...rest,
    headers,
    cache: rest.cache ?? "no-store",
  });

  let json: ApiEnvelope<T> | null = null;
  try {
    json = await res.json();
  } catch {
    // non-JSON response (e.g. 500 HTML error page)
  }

  if (!res.ok || !json?.success) {
    throw new ApiError(
      json?.message ?? `Request failed with status ${res.status}`,
      res.status,
      json?.errors ?? null,
    );
  }

  return json.data;
}

export function apiGet<T = any>(path: string, options: RequestInit = {}) {
  return apiFetch<T>(path, { ...options, method: "GET" });
}

export function apiPost<T = any>(path: string, body?: unknown, options: RequestInit = {}) {
  return apiFetch<T>(path, {
    ...options,
    method: "POST",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

export function apiPut<T = any>(path: string, body?: unknown, options: RequestInit = {}) {
  return apiFetch<T>(path, {
    ...options,
    method: "PUT",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

export function apiDelete<T = any>(path: string, options: RequestInit = {}) {
  return apiFetch<T>(path, { ...options, method: "DELETE" });
}
