export interface PaginatedData<T> {
  data: T[];
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  username?: string | null;
  status: "active" | "inactive" | "suspended" | "pending";
  roles?: Role[];
  created_at?: string;
}

export interface Role {
  id: number;
  name: string;
  slug: string;
  status: string;
  permissions?: Permission[];
}

export interface Permission {
  id: number;
  name: string;
  slug: string;
  module: string;
}

export interface Category {
  id: number;
  parent_id: number | null;
  name: string;
  slug: string;
  description?: string | null;
  is_active: boolean;
  sort_order: number;
  children?: Category[];
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  is_active: boolean;
}

export interface Product {
  id: number;
  category_id: number;
  brand_id: number | null;
  name: string;
  slug: string;
  sku: string;
  description?: string | null;
  purchase_price: string;
  selling_price: string;
  status: "draft" | "active" | "inactive" | "archived";
  thumbnail?: string | null;
  created_at?: string;
}

export interface Supplier {
  id: number;
  company_name: string;
  contact_person?: string | null;
  email?: string | null;
  phone: string;
  status: "active" | "inactive";
}

export interface Purchase {
  id: number;
  supplier_id: number;
  reference_no: string;
  status: "draft" | "confirmed" | "cancelled";
  total_amount: string;
  paid_amount: string;
  created_at?: string;
}

export interface InventoryRow {
  id: number;
  warehouse_id: number;
  product_id: number;
  product_variant_id: number | null;
  quantity: number;
  reserved_quantity: number;
  available_quantity: number;
}

export interface Customer {
  id: number;
  full_name: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  status: "active" | "inactive" | "blocked";
  is_guest: boolean;
}

export interface Order {
  id: number;
  order_number: string;
  source: "website" | "admin";
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  payment_status: "unpaid" | "partially_paid" | "paid" | "refunded";
  subtotal: string;
  discount_amount: string;
  shipping_cost: string;
  tax_amount: string;
  grand_total: string;
  created_at?: string;
  items?: Array<{ product_name: string; sku: string; unit_price: string; quantity: number; total: string }>;
}

export interface Discount {
  id: number;
  name: string;
  type: "percentage" | "fixed";
  value: string;
  applies_to: "all" | "category" | "brand" | "product";
  reference_id: number | null;
  is_active: boolean;
  starts_at?: string | null;
  ends_at?: string | null;
}

export interface Coupon {
  id: number;
  code: string;
  type: "percentage" | "fixed";
  value: string;
  min_order_amount?: string | null;
  usage_limit?: number | null;
  is_active: boolean;
}

export interface TaxRate {
  id: number;
  name: string;
  country_code: string;
  state?: string | null;
  rate_percentage: string;
  is_active: boolean;
}

export interface ShippingZone {
  id: number;
  name: string;
  country_code: string;
  state?: string | null;
  is_active: boolean;
  methods?: ShippingMethod[];
}

export interface ShippingMethod {
  id: number;
  shipping_zone_id: number;
  name: string;
  type: "flat_rate" | "free" | "weight_based";
  base_cost: string;
  is_active: boolean;
}

export interface Payment {
  id: number;
  order_id: number;
  payment_method_id: number;
  amount: string;
  currency: string;
  status: "pending" | "successful" | "failed" | "refunded";
  created_at?: string;
}

export interface ProductReview {
  id: number;
  rating: number;
  title?: string | null;
  comment?: string | null;
  status: "pending" | "approved" | "rejected";
  is_verified_purchase: boolean;
  customer_name?: string;
  created_at?: string;
}

export interface Language {
  id: number;
  code: string;
  name: string;
  is_default: boolean;
  is_active: boolean;
}

export interface DashboardData {
  summary: {
    todays_sales: string;
    monthly_sales: string;
    total_orders: number;
    pending_orders: number;
    completed_orders: number;
    total_customers: number;
  };
  order_stats: Record<string, number>;
  low_stock: InventoryRow[];
  recent_orders: Order[];
  top_products: Array<{ product_name: string; units_sold: number; revenue: string }>;
}
