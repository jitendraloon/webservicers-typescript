import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LayoutDashboard, ShoppingBag, Receipt, Wallet, Headphones, User } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { currentSession } from "@/server/auth/session";

export const metadata: Metadata = {
  title: "Dashboard — LeanCommerce",
};

const GROUPS = [
  {
    label: "Account",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
      { label: "Invoices", href: "/dashboard/invoices", icon: Receipt },
      { label: "Wallet", href: "/dashboard/wallet", icon: Wallet },
      { label: "Support", href: "/dashboard/support", icon: Headphones },
      { label: "Profile", href: "/dashboard/profile", icon: User },
    ],
  },
];

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const session = await currentSession();
  if (!session) redirect("/login");
  if (session.user.role === "ADMIN") redirect("/admin");

  return (
    <AppShell
      brand="LeanCommerce"
      brandMark="L"
      contextLabel="Client Portal"
      homeHref="/dashboard"
      accountName={session.user.name}
      accountMeta={session.user.email}
      groups={GROUPS}
    >
      {children}
    </AppShell>
  );
}