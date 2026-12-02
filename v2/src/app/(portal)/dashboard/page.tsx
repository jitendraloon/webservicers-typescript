import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Layers,
  Plus,
  Receipt,
  ShoppingBag,
  Headphones,
  Wallet,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { money, date } from "@/lib/formatters";
import type { Order } from "@/lib/types";
import {
  getUserOrders,
  getUserInvoices,
  getUserServices,
  getUserTickets,
  walletBalanceCents,
} from "@/server/data";
import { currentSession } from "@/server/auth/session";

export default async function DashboardOverviewPage() {
  const session = (await currentSession())!;
  const [orders, invoices, services, tickets, balance] = await Promise.all([
    getUserOrders(session.user.id),
    getUserInvoices(session.user.id),
    getUserServices(session.user.id),
    getUserTickets(session.user.id),
    walletBalanceCents(session.user.id),
  ]);

  const activeServices = services.filter((s) => s.status === "ACTIVE").length;
  const openOrders = orders.filter((o) => o.status === "PENDING" || o.status === "IN_PROGRESS").length;
  const unpaid = invoices.filter((i) => i.status === "UNPAID" || i.status === "OVERDUE").length;
  const openTickets = tickets.filter((t) => t.status === "OPEN" || t.status === "AWAITING_REPLY").length;

  const columns: Column<Order>[] = [
    {
      key: "reference",
      header: "Order",
      render: (o) => (
        <Link href={`/dashboard/orders/${o.id}`} className="font-mono text-xs font-semibold no-underline" style={{ color: "var(--app-primary)" }}>
          {o.reference}
        </Link>
      ),
    },
    {
      key: "service",
      header: "Service",
      render: (o) => (
        <div>
          <div className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{o.items[0]?.productName ?? "—"}</div>
          <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>{o.items[0]?.packageName ?? ""}</div>
        </div>
      ),
    },
    { key: "status", header: "Status", render: (o) => <Badge tone={statusTone(o.status)}>{o.status.replace(/_/g, " ")}</Badge> },
    { key: "total", header: "Amount", align: "right", render: (o) => <span className="font-mono text-xs font-medium tabular">{money(o.totalCents, o.currency)}</span> },
    { key: "date", header: "Date", render: (o) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{date(o.createdAt)}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${session.user.name.split(" ")[0]}`}
        subtitle="Your services, orders, wallet and support in one place."
        actions={
          <>
            <Link href="/dashboard/wallet"><span className="btn btn-outline btn-sm"><CreditCard className="h-3.5 w-3.5" />Add funds</span></Link>
            <Link href="/dashboard/orders/new"><span className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" />New order</span></Link>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: "var(--app-muted)" }}>Active services</span>
            <Layers className="h-4 w-4" style={{ color: "var(--app-primary)" }} />
          </div>
          <div className="mt-2 text-2xl font-bold tabular" style={{ color: "var(--app-ink)" }}>{activeServices}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: "var(--app-muted)" }}>Open orders</span>
            <ShoppingBag className="h-4 w-4" style={{ color: "var(--app-warning)" }} />
          </div>
          <div className="mt-2 text-2xl font-bold tabular" style={{ color: "var(--app-ink)" }}>{openOrders}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: "var(--app-muted)" }}>Wallet balance</span>
            <Wallet className="h-4 w-4" style={{ color: "var(--app-success)" }} />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular" style={{ color: "var(--app-ink)" }}>{money(balance)}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium" style={{ color: "var(--app-muted)" }}>Unpaid invoices</span>
            <Receipt className="h-4 w-4" style={{ color: "var(--app-danger)" }} />
          </div>
          <div className="mt-2 text-2xl font-bold tabular" style={{ color: "var(--app-ink)" }}>{unpaid}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold" style={{ color: "var(--app-ink)" }}>Recent orders</h3>
            <Link href="/dashboard/orders" className="text-xs font-semibold no-underline" style={{ color: "var(--app-primary)" }}>View all →</Link>
          </div>
          <DataTable columns={columns} data={orders.slice(0, 5)} rowKey={(o) => o.id} empty="No orders yet." />
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" style={{ color: "var(--app-success)" }} />
            <h3 className="text-sm font-semibold" style={{ color: "var(--app-ink)" }}>Quick actions</h3>
          </div>
          <div className="space-y-2">
            {[
              { label: "Browse services", href: "/services", icon: Layers },
              { label: "Open support desk", href: "/dashboard/support", icon: Headphones },
              { label: "View invoices", href: "/dashboard/invoices", icon: Receipt },
              { label: "Top up wallet", href: "/dashboard/wallet", icon: Wallet },
            ].map((a) => {
              const Icon = a.icon;
              return (
                <Link key={a.href} href={a.href} className="flex items-center justify-between rounded-[var(--app-radius-sm)] border px-3 py-2.5 text-xs font-medium no-underline hover:bg-[var(--app-accent)]" style={{ borderColor: "var(--app-line)", color: "var(--app-ink)" }}>
                  <span className="flex items-center gap-2"><Icon className="h-4 w-4" style={{ color: "var(--app-primary)" }} />{a.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" style={{ color: "var(--app-muted)" }} />
                </Link>
              );
            })}
          </div>
          <p className="mt-4 text-[11px]" style={{ color: "var(--app-muted)" }}>
            {openTickets} open support ticket{openTickets === 1 ? "" : "s"}.
          </p>
        </Card>
      </div>
    </div>
  );
}