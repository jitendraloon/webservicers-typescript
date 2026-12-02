import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { money, date } from "@/lib/formatters";
import type { Invoice } from "@/lib/types";
import { getUserInvoices } from "@/server/data";
import { currentSession } from "@/server/auth/session";

export default async function InvoicesPage() {
  const session = (await currentSession())!;
  const invoices = await getUserInvoices(session.user.id);

  const columns: Column<Invoice>[] = [
    {
      key: "invoiceNumber",
      header: "Invoice",
      render: (i) => (
        <Link href={`/dashboard/invoices/${i.id}`} className="font-mono text-xs font-semibold no-underline" style={{ color: "var(--app-primary)" }}>
          {i.invoiceNumber}
        </Link>
      ),
    },
    { key: "status", header: "Status", render: (i) => <Badge tone={statusTone(i.status)}>{i.status}</Badge> },
    { key: "total", header: "Amount", align: "right", render: (i) => <span className="font-mono text-xs font-medium tabular">{money(i.totalCents, i.currency)}</span> },
    { key: "due", header: "Due", render: (i) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{i.dueAt ? date(i.dueAt) : "—"}</span> },
    { key: "created", header: "Issued", render: (i) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{date(i.createdAt)}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Invoices" subtitle="View and download your invoices." />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={invoices} rowKey={(i) => i.id} empty="No invoices yet." />
      </Card>
    </div>
  );
}