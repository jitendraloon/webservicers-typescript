import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { money, date } from "@/lib/formatters";
import { getUserOrders } from "@/server/data";
import { currentSession } from "@/server/auth/session";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = (await currentSession())!;
  const orders = await getUserOrders(session.user.id);
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Order ${order.reference}`}
        subtitle={`Placed ${date(order.createdAt)}`}
        actions={<Link href="/dashboard/orders"><span className="btn btn-outline btn-sm"><ArrowLeft className="h-3.5 w-3.5" />All orders</span></Link>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="p-5 lg:col-span-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold" style={{ color: "var(--app-ink)" }}>Items</h3>
            <Badge tone={statusTone(order.status)}>{order.status.replace(/_/g, " ")}</Badge>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Package</th>
                <th style={{ textAlign: "center" }}>Qty</th>
                <th style={{ textAlign: "right" }}>Unit</th>
                <th style={{ textAlign: "right" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((it) => (
                <tr key={it.id}>
                  <td style={{ color: "var(--app-ink)" }}>{it.productName}</td>
                  <td style={{ color: "var(--app-muted)" }}>{it.packageName ?? "—"}</td>
                  <td style={{ textAlign: "center" }} className="tabular">{it.quantity}</td>
                  <td style={{ textAlign: "right" }} className="font-mono tabular">{money(it.unitPriceCents, order.currency)}</td>
                  <td style={{ textAlign: "right" }} className="font-mono font-medium tabular">{money(it.unitPriceCents * it.quantity, order.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {order.notes && (
            <div className="mt-4 rounded-[var(--app-radius-sm)] p-3 text-xs" style={{ background: "var(--app-accent)", color: "var(--app-ink)" }}>
              <span className="font-semibold">Notes: </span>{order.notes}
            </div>
          )}
        </Card>

        <Card className="p-5 lg:col-span-4 h-fit">
          <h3 className="text-sm font-bold mb-3" style={{ color: "var(--app-ink)" }}>Summary</h3>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between"><dt style={{ color: "var(--app-muted)" }}>Reference</dt><dd className="font-mono">{order.reference}</dd></div>
            <div className="flex justify-between"><dt style={{ color: "var(--app-muted)" }}>Status</dt><dd><Badge tone={statusTone(order.status)}>{order.status.replace(/_/g, " ")}</Badge></dd></div>
            <div className="flex justify-between border-t pt-2 mt-2" style={{ borderColor: "var(--app-line)" }}><dt className="font-semibold" style={{ color: "var(--app-ink)" }}>Total</dt><dd className="font-mono text-base font-bold tabular" style={{ color: "var(--app-ink)" }}>{money(order.totalCents, order.currency)}</dd></div>
          </dl>
        </Card>
      </div>
    </div>
  );
}