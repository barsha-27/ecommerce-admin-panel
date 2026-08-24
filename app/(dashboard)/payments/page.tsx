import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

// The backend does not currently expose a global "list all payments"
// endpoint (payments are initiated/refunded per-order). Manage payments
// from an order's detail page (Orders > [order] > Initiate/Refund).
// A GET /payments index can be added to the backend if a global ledger
// view is needed — this page is a placeholder for that.
export default function PaymentsPage() {
  return (
    <div>
      <PageHeader title="Payments" description="Payments are managed from each order's detail page." />
      <EmptyState
        title="No global payment ledger yet"
        description="Open an order (Orders → select an order) to initiate or refund its payment. A dedicated payments list can be added to the backend if you need one."
      />
    </div>
  );
}
