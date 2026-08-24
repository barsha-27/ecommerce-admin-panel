import { Badge } from "@/components/ui/badge";
import { titleCase } from "@/lib/utils";

const STATUS_VARIANT: Record<string, "default" | "secondary" | "success" | "warning" | "destructive" | "outline"> = {
  active: "success",
  approved: "success",
  successful: "success",
  paid: "success",
  completed: "success",
  delivered: "success",
  confirmed: "default",
  processing: "default",
  shipped: "default",
  partially_paid: "warning",
  pending: "warning",
  draft: "secondary",
  inactive: "secondary",
  suspended: "destructive",
  blocked: "destructive",
  cancelled: "destructive",
  rejected: "destructive",
  failed: "destructive",
  refunded: "destructive",
  unpaid: "destructive",
  returned: "outline",
  expired: "outline",
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge variant={STATUS_VARIANT[status] ?? "outline"}>{titleCase(status)}</Badge>;
}
