import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  Activity,
  Headphones,
  Package,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { currentSession } from "@/server/auth/session";

export const metadata: Metadata = {
  title: "Admin — LeanCommerce",
};

const GROUPS = [
  {
    label: "Manage",
    items: [
      { label: "Overview", href: "/admin", icon: Activity },
      { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
      { label: "Products", href: "/admin/products", icon: Package },
      { label: "Invoices", href: "/admin/invoices", icon: Receipt },
      { label: "Customers", href: "/admin/customers", icon: Users },
      { label: "Tickets", href: "/admin/tickets", icon: Headphones },
      { label: "Settings", href: "/admin/settings", icon: ShieldCheck },
    ],
  },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await currentSession();
  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  return (
    <AppShell
      brand="LeanCommerce"
      brandMark="L"
      contextLabel="Admin Console"
      homeHref="/admin"
      accountName={session.user.name}
      accountMeta={session.user.email}
      groups={GROUPS}
    >
      {children}
    </AppShell>
  );
}