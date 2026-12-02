import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { date } from "@/lib/formatters";
import { adminTickets } from "@/server/admin-data";

interface AdminTicketRow {
  id: string;
  ticketNumber: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
  messages: { senderType: string; body: string; createdAt: string }[];
}

export default async function AdminTicketsPage() {
  const tickets = (await adminTickets()) as unknown as AdminTicketRow[];

  const columns: Column<AdminTicketRow>[] = [
    { key: "ticketNumber", header: "Ticket", render: (t) => <span className="font-mono text-xs font-semibold">{t.ticketNumber}</span> },
    {
      key: "customer",
      header: "Customer",
      render: (t) => (
        <div>
          <div className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{t.customerName}</div>
          <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>{t.customerEmail}</div>
        </div>
      ),
    },
    { key: "subject", header: "Subject", render: (t) => <span className="text-xs" style={{ color: "var(--app-ink)" }}>{t.subject}</span> },
    { key: "priority", header: "Priority", render: (t) => <Badge tone={t.priority === "URGENT" ? "danger" : t.priority === "HIGH" ? "warning" : "neutral"}>{t.priority}</Badge> },
    { key: "status", header: "Status", render: (t) => <Badge tone={statusTone(t.status)}>{t.status.replace(/_/g, " ")}</Badge> },
    { key: "messages", header: "Msgs", align: "center", render: (t) => <span className="tabular">{t.messages.length}</span> },
    { key: "updated", header: "Updated", render: (t) => <span className="text-xs" style={{ color: "var(--app-muted)" }}>{date(t.updatedAt)}</span> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Support tickets" subtitle="Customer requests and their status." />
      <Card className="overflow-hidden">
        <DataTable columns={columns} data={tickets} rowKey={(t) => t.id} empty="No tickets yet." />
      </Card>
    </div>
  );
}