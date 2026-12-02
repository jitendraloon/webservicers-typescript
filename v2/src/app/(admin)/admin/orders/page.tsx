import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { money, date } from "@/lib/formatters";
import { adminOrders } from "@/server/admin-data";

interface AdminOrderRow {
  id: string;
  reference: string;
  customerName: string;
  customerEmail: string;
  status: string;
  totalCents: number;
  currency: string;
  items: { productName: string; quantity: number }[];
  createdAt: string;
}

export default async function AdminOrdersPage() {
  const orders = (await adminOrders()) as unknown as AdminOrderRow[];

  const columns: Column<AdminOrderRow>[] = [
    { key: "reference", header: "Order", render: (o) => <span className="font-mono text-xs font-semibold">{o.reference}</span> },
    {
      key: "customer",
      header: "Customer",
      render: (o) => (
        <div>
          <div className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{o.customerName}</div>
          <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>{o.customerEmail}</div>
        </div>
      ),
    },
    {
      key: "items",
      header: "Items",
      render: (o) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{o.items.map((i) => `${i.productName}${i.quantity > 1 ? ` ×${i.quantity}` : ""}`).join(", ")}</span>,
    },
    { key: "status", header: "Status", render: (o) => <Badge tone={statusTone(o.status)}>{o.status.replace(/_/g, " ")}</Badge> },
    { key: "total", header: "Total", align: "right", render: (o) => <span className="font-mono text-xs font-medium tabular">{money(o.totalCents, o.currency)}</span> },
    { key: "date", header: "Date", render: (o) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{date(o.createdAt)}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Orders" subtitle="All customer orders across the platform." />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={orders} rowKey={(o) => o.id} empty="No orders yet." />
      </Card>
    </div>
  );
}