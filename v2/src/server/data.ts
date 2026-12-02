import { db } from "@/server/db";
import { jsonSafe } from "@/server/api-helpers";
import type {
  Order,
  Invoice,
  ClientService,
  BalanceMovement,
  Ticket,
  Notification,
} from "@/lib/types";

/** Load a user's wallet balance (sum of credit - debit) in cents. */
export async function walletBalanceCents(userId: string): Promise<number> {
  const rows = await db.balanceMovement.findMany({ where: { userId } });
  return rows.reduce((sum, r) => {
    const amt = Number(r.amountCents);
    return r.type === "CREDIT" ? sum + amt : sum - amt;
  }, 0);
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  const rows = await db.order.findMany({
    where: { userId },
    include: { items: { include: { product: true, package: true } } },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((o) => ({
      id: o.id,
      reference: o.reference,
      userId: o.userId,
      status: o.status,
      totalCents: Number(o.totalCents),
      currency: o.currency,
      notes: o.notes,
      createdAt: o.createdAt.toISOString(),
      items: o.items.map((it) => ({
        id: it.id,
        productId: it.productId,
        packageId: it.packageId,
        quantity: it.quantity,
        unitPriceCents: Number(it.unitPriceCents),
        productName: it.product.name,
        packageName: it.package?.name ?? null,
      })),
    })),
  );
}

export async function getUserInvoices(userId: string): Promise<Invoice[]> {
  const rows = await db.invoice.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((inv) => ({
      id: inv.id,
      invoiceNumber: inv.invoiceNumber,
      userId: inv.userId,
      orderId: inv.orderId,
      subtotalCents: Number(inv.subtotalCents),
      taxCents: Number(inv.taxCents),
      totalCents: Number(inv.totalCents),
      currency: inv.currency,
      status: inv.status,
      items: inv.items.map((i) => ({
        id: i.id,
        description: i.description,
        amountCents: Number(i.amountCents),
        quantity: i.quantity,
      })),
      dueAt: inv.dueAt?.toISOString() ?? null,
      paidAt: inv.paidAt?.toISOString() ?? null,
      createdAt: inv.createdAt.toISOString(),
    })),
  );
}

export async function getUserServices(userId: string): Promise<ClientService[]> {
  const rows = await db.clientService.findMany({
    where: { userId },
    include: { product: true, package: true },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((s) => ({
      id: s.id,
      orderId: s.orderId,
      userId: s.userId,
      productId: s.productId,
      packageId: s.packageId,
      cycle: s.cycle,
      status: s.status,
      productName: s.product.name,
      packageName: s.package?.name ?? null,
      nextDueAt: s.nextDueAt?.toISOString() ?? null,
      createdAt: s.createdAt.toISOString(),
    })),
  );
}

export async function getUserMovements(userId: string): Promise<BalanceMovement[]> {
  const rows = await db.balanceMovement.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return jsonSafe(
    rows.map((m) => ({
      id: m.id,
      type: m.type,
      amountCents: Number(m.amountCents),
      currency: m.currency,
      reference: m.reference,
      description: m.description,
      createdAt: m.createdAt.toISOString(),
    })),
  );
}

export async function getUserTickets(userId: string): Promise<Ticket[]> {
  const rows = await db.ticket.findMany({
    where: { userId },
    include: { messages: { orderBy: { createdAt: "asc" } } },
    orderBy: { updatedAt: "desc" },
  });
  return jsonSafe(
    rows.map((t) => ({
      id: t.id,
      ticketNumber: t.ticketNumber,
      userId: t.userId,
      subject: t.subject,
      status: t.status,
      priority: t.priority,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
      messages: t.messages.map((m) => ({
        id: m.id,
        senderType: m.senderType,
        body: m.body,
        createdAt: m.createdAt.toISOString(),
      })),
    })),
  );
}

export async function getUserNotifications(userId: string): Promise<Notification[]> {
  const rows = await db.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  return jsonSafe(
    rows.map((n) => ({
      id: n.id,
      title: n.title,
      body: n.body,
      href: n.href,
      read: n.read,
      createdAt: n.createdAt.toISOString(),
    })),
  );
}