import Link from "next/link";
import { Activity, DollarSign, FileText, Package, ShoppingBag, Users, Ticket } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { money, date } from "@/lib/formatters";
import { adminOverview } from "@/server/admin-data";

export default async function AdminOverviewPage() {
  const data = await adminOverview();

  const kpis = [
    { label: "Collected revenue", value: money(data.kpis.collectedCents), icon: DollarSign, color: "var(--app-success)" },
    { label: "Open receivables", value: money(data.kpis.receivablesCents), icon: FileText, color: "var(--app-warning)" },
    { label: "Total orders", value: String(data.kpis.orders), icon: ShoppingBag, color: "var(--app-primary)" },
    { label: "Customers", value: String(data.kpis.customers), icon: Users, color: "var(--app-primary)" },
    { label: "Products", value: String(data.kpis.products), icon: Package, color: "var(--app-primary)" },
    { label: "Open tickets", value: String(data.kpis.openTickets), icon: Ticket, color: "var(--app-danger)" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin overview"
        subtitle="Platform health, revenue and recent activity."
        actions={<Link href="/admin/orders"><span className="btn btn-primary btn-sm">Manage orders</span></Link>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label} className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: "var(--app-muted)" }}>{k.label}</span>
                <Icon className="h-4 w-4" style={{ color: k.color }} />
              </div>
              <div className="mt-2 text-2xl font-bold tabular" style={{ color: "var(--app-ink)" }}>{k.value}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <h3 className="text-sm font-bold mb-4" style={{ color: "var(--app-ink)" }}>Recent orders</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Customer</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.recentOrders.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono text-xs font-semibold">{o.reference}</td>
                  <td style={{ color: "var(--app-ink)" }} className="text-xs">{o.customer}</td>
                  <td><Badge tone={statusTone(o.status)}>{o.status.replace(/_/g, " ")}</Badge></td>
                  <td style={{ textAlign: "right" }} className="font-mono tabular text-xs">{money(o.totalCents, o.currency)}</td>
                  <td className="text-xs" style={{ color: "var(--app-muted)" }}>{date(o.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.recentOrders.length === 0 && <p className="text-xs py-6 text-center" style={{ color: "var(--app-muted)" }}>No orders yet.</p>}
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: "var(--app-ink)" }}>
            <Activity className="h-4 w-4" style={{ color: "var(--app-primary)" }} /> Order pipeline
          </h3>
          <div className="space-y-3">
            {data.statusBreakdown.map((s) => {
              const max = Math.max(1, ...data.statusBreakdown.map((x) => x.count));
              return (
                <div key={s.status}>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: "var(--app-ink)" }}>{s.status.replace(/_/g, " ")}</span>
                    <span className="font-mono tabular" style={{ color: "var(--app-muted)" }}>{s.count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: "var(--app-accent)" }}>
                    <div className="h-full rounded-full" style={{ width: `${(s.count / max) * 100}%`, background: "var(--app-primary)" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}