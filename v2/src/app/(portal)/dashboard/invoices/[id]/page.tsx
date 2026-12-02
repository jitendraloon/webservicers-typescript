import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { money, date } from "@/lib/formatters";
import { getUserInvoices } from "@/server/data";
import { currentSession } from "@/server/auth/session";

export default async function InvoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = (await currentSession())!;
  const invoices = await getUserInvoices(session.user.id);
  const invoice = invoices.find((i) => i.id === id);
  if (!invoice) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Invoice ${invoice.invoiceNumber}`}
        subtitle={`Issued ${date(invoice.createdAt)}`}
        actions={<Link href="/dashboard/invoices"><span className="btn btn-outline btn-sm"><ArrowLeft className="h-3.5 w-3.5" />All invoices</span></Link>}
      />

      <Card className="p-6">
        <div className="flex items-start justify-between border-b pb-5 mb-5" style={{ borderColor: "var(--app-line)" }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--app-muted)" }}>Invoice</div>
            <div className="text-xl font-extrabold font-mono" style={{ color: "var(--app-ink)" }}>{invoice.invoiceNumber}</div>
          </div>
          <Badge tone={statusTone(invoice.status)}>{invoice.status}</Badge>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Description</th>
              <th style={{ textAlign: "center" }}>Qty</th>
              <th style={{ textAlign: "right" }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((it) => (
              <tr key={it.id}>
                <td style={{ color: "var(--app-ink)" }}>{it.description}</td>
                <td style={{ textAlign: "center" }} className="tabular">{it.quantity}</td>
                <td style={{ textAlign: "right" }} className="font-mono tabular">{money(it.amountCents * it.quantity, invoice.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 ml-auto max-w-xs space-y-1.5 text-xs">
          <div className="flex justify-between"><span style={{ color: "var(--app-muted)" }}>Subtotal</span><span className="font-mono tabular">{money(invoice.subtotalCents, invoice.currency)}</span></div>
          <div className="flex justify-between"><span style={{ color: "var(--app-muted)" }}>Tax</span><span className="font-mono tabular">{money(invoice.taxCents, invoice.currency)}</span></div>
          <div className="flex justify-between border-t pt-2 mt-1" style={{ borderColor: "var(--app-line)" }}><span className="font-bold" style={{ color: "var(--app-ink)" }}>Total</span><span className="font-mono text-base font-bold tabular" style={{ color: "var(--app-ink)" }}>{money(invoice.totalCents, invoice.currency)}</span></div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 text-xs" style={{ color: "var(--app-muted)" }}>
          <span>Due: <strong>{invoice.dueAt ? date(invoice.dueAt) : "—"}</strong></span>
          {invoice.paidAt && <span>Paid: <strong>{date(invoice.paidAt)}</strong></span>}
        </div>
      </Card>
    </div>
  );
}