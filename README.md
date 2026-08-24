# Commerce Admin — Next.js Admin Panel

Full admin panel for the Laravel e-commerce backend, built with the
**Next.js App Router** (`app/` directory), **Tailwind + shadcn/ui**, and
the framework-standard data flow: **Server Components** for reads,
**Server Actions** for writes, and an **httpOnly cookie** for the
Sanctum bearer token — so the token and the backend URL never reach the
browser bundle.

## Modules covered

Dashboard · Categories · Brands · Products (+ Variants entry point) ·
Suppliers · Purchases · Inventory · Customers · Orders (full status
workflow: confirm → process → ship → deliver / cancel / return) ·
Discounts · Coupons · Tax Rates · Shipping (zones + methods) · Reviews ·
Website/CMS (settings + sliders) · Languages · Users (+ role assignment) ·
Roles · Settings · Reports (sales/profit by date range) · Report Exports ·
Payments (per-order, see note below).

## Architecture

```
app/
├── login/                     Public — login page, form, server action
├── logout/route.ts            Clears the session cookie, redirects
├── (dashboard)/                Every authenticated route lives here
│   ├── layout.tsx              Sidebar + Topbar shell
│   ├── dashboard/               Summary cards, low stock, recent orders
│   ├── <module>/
│   │   ├── page.tsx             List (Server Component, calls apiGet)
│   │   ├── actions.ts           Server Actions (create/update/delete/…)
│   │   ├── new/page.tsx         Create form
│   │   └── [id]/edit/page.tsx   Edit form
│   └── ...
├── api/lookups/[resource]/     Thin server-side proxy so Client
│                                Components can populate dropdowns
│                                (supplier picker, warehouse picker, etc.)
│                                without ever holding the bearer token.
lib/
├── api.ts                      apiFetch/apiGet/apiPost/apiPut/apiDelete —
│                                the ONE place that calls the Laravel API
├── session.ts                  httpOnly cookie read/write (server-only)
├── types.ts                    Shared TypeScript types matching the API
└── utils.ts                    cn(), formatCurrency(), formatDate(), …
components/
├── ui/                         shadcn-style primitives (button, input,
│                                table, select, dialog, dropdown-menu, …)
├── layout/                     Sidebar, Topbar, nav config
└── shared/                     DataTable, PageHeader, StatusBadge,
                                 ConfirmDeleteButton, FormError, EmptyState
middleware.ts                   Redirects unauthenticated requests to /login
```

## Every module follows the same pattern

```
Server Component (list) → apiGet()
Server Action (create/update/delete) → apiPost/apiPut/apiDelete()
  → revalidatePath() → redirect() or return {} to show inline errors
Client Component (form) → useActionState(action, {}) for pending/error state
```

## Setup

```bash
npm install
cp .env.local.example .env.local
# edit .env.local: point API_BASE_URL at your running Laravel backend
npm run dev
```

Visit `http://localhost:3000` — it redirects to `/login`. Sign in with
the admin account from the backend's `AdminUserSeeder`
(`admin@example.com` / `Admin@12345` by default, if you ran `php artisan
db:seed`).

## Known gaps / next steps

These map to backend endpoints that don't exist yet — the frontend has a
clear placeholder or workaround noted in code comments at each spot:

- **Payments**: no `GET /payments` list endpoint in the backend (payments
  are initiated/refunded per-order only). The Payments nav page explains
  this; use an order's detail page instead. Add a `PaymentController@index`
  to the backend to build a real global ledger view here.
- **Report Exports history**: `GET /reports/export/{id}` (single) exists,
  but there's no "list all my exports" index yet. Add one to the backend
  to replace the placeholder on `/reports/exports`.
- **Reviews moderation queue**: aggregates reviews by iterating recent
  products (`GET /products/{id}/reviews` per product) since there's no
  single "all pending reviews" endpoint. Fine for a small catalog; add a
  dedicated backend endpoint if the catalog grows large.
- **Warehouses**: the original backend build didn't expose warehouse
  CRUD via the API (only inventory rows). A minimal
  `WarehouseController@index/store` was added as part of this frontend
  work — make sure you're using the updated backend zip that includes
  `GET/POST /api/warehouses`.
- **Variant management UI**: Products link to `/products/{id}/edit#variants`
  but a dedicated variant generator/editor screen isn't built yet — use
  the API directly (`POST /products/{id}/variants/generate`) or extend
  the edit page.
- **Coupon-in-checkout, admin order creation, checkout flow UI**: this is
  an *admin* panel, not the storefront — checkout/cart screens weren't
  built here since customers use a separate storefront app. Admin Order
  creation (`POST /admin-orders`) is not yet wired to a UI screen; add
  one under `/orders/new` reusing the same product-picker pattern as
  Purchases if staff need to place phone orders from this panel.

## Design

Tokens live in `app/globals.css` as CSS variables (HSL), consumed via
Tailwind's `hsl(var(--x))` pattern — the shadcn/ui convention. Primary
accent is a deep teal (commerce/inventory association) instead of the
default indigo, with amber for warnings/pending states. Edit the `:root`
block to re-theme globally.
