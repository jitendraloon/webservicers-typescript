import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { money, date } from "@/lib/formatters";
import type { Order } from "@/lib/types";
import { getUserOrders } from "@/server/data";
import { currentSession } from "@/server/auth/session";

export default async function OrdersPage() {
  const session = (await currentSession())!;
  const orders = await getUserOrders(session.user.id);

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
          <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>
            {o.items.map((i) => `${i.productName}${i.quantity > 1 ? ` ×${i.quantity}` : ""}`).join(", ")}
          </div>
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
        title="Orders"
        subtitle="Track every service order from placement to delivery."
        actions={<Link href="/dashboard/orders/new"><span className="btn btn-primary btn-sm"><Plus className="h-3.5 w-3.5" />New order</span></Link>}
      />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={orders} rowKey={(o) => o.id} empty="You have not placed any orders yet." />
      </Card>
    </div>
  );
}