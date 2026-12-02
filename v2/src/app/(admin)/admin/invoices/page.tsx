import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { money, date } from "@/lib/formatters";
import { adminInvoices } from "@/server/admin-data";

interface AdminInvoiceRow {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerEmail: string;
  status: string;
  totalCents: number;
  currency: string;
  createdAt: string;
  paidAt: string | null;
}

export default async function AdminInvoicesPage() {
  const invoices = (await adminInvoices()) as unknown as AdminInvoiceRow[];

  const columns: Column<AdminInvoiceRow>[] = [
    { key: "invoiceNumber", header: "Invoice", render: (i) => <span className="font-mono text-xs font-semibold">{i.invoiceNumber}</span> },
    {
      key: "customer",
      header: "Customer",
      render: (i) => (
        <div>
          <div className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{i.customerName}</div>
          <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>{i.customerEmail}</div>
        </div>
      ),
    },
    { key: "status", header: "Status", render: (i) => <Badge tone={statusTone(i.status)}>{i.status}</Badge> },
    { key: "total", header: "Total", align: "right", render: (i) => <span className="font-mono text-xs font-medium tabular">{money(i.totalCents, i.currency)}</span> },
    { key: "created", header: "Issued", render: (i) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{date(i.createdAt)}</span> },
    { key: "paid", header: "Paid", render: (i) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{i.paidAt ? date(i.paidAt) : "—"}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Invoices" subtitle="All invoices and payment status." />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={invoices} rowKey={(i) => i.id} empty="No invoices yet." />
      </Card>
    </div>
  );
}