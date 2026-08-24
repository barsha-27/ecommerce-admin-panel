import { NextResponse } from "next/server";
import { apiGet } from "@/lib/api";

/**
 * Thin server-side proxy so Client Components can populate dropdowns
 * (supplier picker, product picker, etc.) without ever holding the
 * Laravel bearer token themselves — this route handler attaches it
 * server-side via apiGet(), same as any Server Component.
 */
const RESOURCE_MAP: Record<string, string> = {
  suppliers: "/suppliers",
  products: "/products",
  categories: "/categories",
  brands: "/brands",
  warehouses: "/warehouses",
  customers: "/customers",
  coupons: "/coupons",
  "shipping-methods": "/shipping/zones",
  "payment-methods": "/settings", // placeholder — wire to a real payment_methods list if/when exposed
  roles: "/roles",
  permissions: "/roles", // permissions are embedded in roles; adjust if a dedicated list is added
  languages: "/languages",
  "tax-rates": "/tax-rates",
};

export async function GET(_req: Request, { params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  const path = RESOURCE_MAP[resource];

  if (!path) {
    return NextResponse.json({ error: `Unknown lookup resource: ${resource}` }, { status: 404 });
  }

  try {
    const data = await apiGet(`${path}?per_page=100`);
    // Paginated endpoints return { data: [...] }; flat endpoints return [...] directly.
    const list = Array.isArray(data) ? data : (data as any)?.data ?? [];
    return NextResponse.json(list);
  } catch (err: any) {
    return NextResponse.json({ error: err.message ?? "Lookup failed" }, { status: 500 });
  }
}
