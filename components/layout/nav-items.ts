import {
  LayoutDashboard, Settings, Users, Shield, MapPin, Truck, FolderTree, Tag,
  Package, Layers, ShoppingCart, Boxes, UserRound, Heart, ShoppingBag,
  Percent, Ticket, Receipt, MapPinned, CreditCard, ClipboardList, Star,
  Globe, Languages, BarChart3, FileDown, Image as ImageIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: any;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Catalog",
    items: [
      { label: "Categories", href: "/categories", icon: FolderTree },
      { label: "Brands", href: "/brands", icon: Tag },
      { label: "Products", href: "/products", icon: Package },
      { label: "Reviews", href: "/reviews", icon: Star },
    ],
  },
  {
    title: "Procurement & Stock",
    items: [
      { label: "Suppliers", href: "/suppliers", icon: Truck },
      { label: "Purchases", href: "/purchases", icon: ClipboardList },
      { label: "Inventory", href: "/inventory", icon: Boxes },
    ],
  },
  {
    title: "Sales",
    items: [
      { label: "Orders", href: "/orders", icon: ShoppingCart },
      { label: "Payments", href: "/payments", icon: CreditCard },
      { label: "Customers", href: "/customers", icon: UserRound },
    ],
  },
  {
    title: "Pricing Rules",
    items: [
      { label: "Discounts", href: "/discounts", icon: Percent },
      { label: "Coupons", href: "/coupons", icon: Ticket },
      { label: "Tax Rates", href: "/tax-rates", icon: Receipt },
      { label: "Shipping", href: "/shipping", icon: MapPinned },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "Website / CMS", href: "/website", icon: Globe },
      { label: "Languages", href: "/languages", icon: Languages },
    ],
  },
  {
    title: "Reports",
    items: [
      { label: "Reports", href: "/reports", icon: BarChart3 },
      { label: "Exports", href: "/reports/exports", icon: FileDown },
    ],
  },
  {
    title: "Administration",
    items: [
      { label: "Users", href: "/users", icon: Users },
      { label: "Roles", href: "/roles", icon: Shield },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];
