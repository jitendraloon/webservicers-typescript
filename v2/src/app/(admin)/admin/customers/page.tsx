import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { date } from "@/lib/formatters";
import { adminCustomers } from "@/server/admin-data";

interface AdminCustomerRow {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  orders: number;
  invoices: number;
  tickets: number;
  createdAt: string;
}

export default async function AdminCustomersPage() {
  const customers = (await adminCustomers()) as unknown as AdminCustomerRow[];

  const columns: Column<AdminCustomerRow>[] = [
    {
      key: "name",
      header: "Customer",
      render: (c) => (
        <div>
          <div className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{c.name}</div>
          <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>{c.email}</div>
        </div>
      ),
    },
    { key: "role", header: "Role", render: (c) => <Badge tone={c.role === "ADMIN" ? "primary" : "neutral"}>{c.role}</Badge> },
    { key: "status", header: "Status", render: (c) => <Badge tone={statusTone(c.status)}>{c.status}</Badge> },
    { key: "orders", header: "Orders", align: "center", render: (c) => <span className="tabular">{c.orders}</span> },
    { key: "invoices", header: "Invoices", align: "center", render: (c) => <span className="tabular">{c.invoices}</span> },
    { key: "tickets", header: "Tickets", align: "center", render: (c) => <span className="tabular">{c.tickets}</span> },
    { key: "created", header: "Joined", render: (c) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{date(c.createdAt)}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Customers" subtitle="Registered users and their activity." />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={customers} rowKey={(c) => c.id} empty="No customers yet." />
      </Card>
    </div>
  );
}