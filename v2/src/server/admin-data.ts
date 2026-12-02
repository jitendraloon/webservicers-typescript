import { db } from "@/server/db";
import { jsonSafe } from "@/server/api-helpers";

/** Admin: platform-wide counts + recent activity. */
export async function adminOverview() {
  const [orders, invoices, users, products, tickets] = await Promise.all([
    db.order.findMany({ include: { items: true, user: true }, orderBy: { createdAt: "desc" }, take: 100 }),
    db.invoice.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
    db.user.findMany({ orderBy: { createdAt: "desc" } }),
    db.product.findMany({ include: { packages: true } }),
    db.ticket.findMany({ orderBy: { updatedAt: "desc" }, take: 100 }),
  ]);

  const collected = invoices.filter((i) => i.status === "PAID").reduce((s, i) => s + Number(i.totalCents), 0);
  const receivables = invoices.filter((i) => i.status === "UNPAID" || i.status === "OVERDUE").reduce((s, i) => s + Number(i.totalCents), 0);

  return jsonSafe({
    kpis: {
      collectedCents: collected,
      receivablesCents: receivables,
      orders: orders.length,
      customers: users.filter((u) => u.role === "USER").length,
      products: products.length,
      openTickets: tickets.filter((t) => t.status === "OPEN" || t.status === "AWAITING_REPLY").length,
    },
    recentOrders: orders.slice(0, 6).map((o) => ({
      id: o.id,
      reference: o.reference,
      customer: o.user.name,
      status: o.status,
      totalCents: Number(o.totalCents),
      currency: o.currency,
      createdAt: o.createdAt.toISOString(),
    })),
    statusBreakdown: ["PENDING", "IN_PROGRESS", "COMPLETED", "CANCELLED"].map((s) => ({
      status: s,
      count: orders.filter((o) => o.status === s).length,
    })),
  });
}

export async function adminOrders() {
  const rows = await db.order.findMany({
    include: { items: { include: { product: true } }, user: true },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((o) => ({
      id: o.id,
      reference: o.reference,
      customerName: o.user.name,
      customerEmail: o.user.email,
      status: o.status,
      totalCents: Number(o.totalCents),
      currency: o.currency,
      items: o.items.map((i) => ({ productName: i.product.name, quantity: i.quantity })),
      createdAt: o.createdAt.toISOString(),
    })),
  );
}

export async function adminProducts() {
  const rows = await db.product.findMany({
    include: { packages: true, category: true },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      status: p.status,
      featured: p.featured,
      category: p.category?.name ?? null,
      packages: p.packages.map((pk) => ({
        id: pk.id,
        name: pk.name,
        priceCents: Number(pk.priceCents),
        currency: pk.currency,
        billingCycle: pk.billingCycle,
        isPopular: pk.isPopular,
      })),
    })),
  );
}

export async function adminInvoices() {
  const rows = await db.invoice.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((i) => ({
      id: i.id,
      invoiceNumber: i.invoiceNumber,
      customerName: i.user.name,
      customerEmail: i.user.email,
      status: i.status,
      totalCents: Number(i.totalCents),
      currency: i.currency,
      createdAt: i.createdAt.toISOString(),
      paidAt: i.paidAt?.toISOString() ?? null,
    })),
  );
}

export async function adminCustomers() {
  const rows = await db.user.findMany({
    include: { _count: { select: { orders: true, invoices: true, tickets: true } } },
    orderBy: { createdAt: "desc" },
  });
  return jsonSafe(
    rows.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status,
      orders: u._count.orders,
      invoices: u._count.invoices,
      tickets: u._count.tickets,
      createdAt: u.createdAt.toISOString(),
    })),
  );
}

export async function adminTickets() {
  const rows = await db.ticket.findMany({
    include: { user: true, messages: { orderBy: { createdAt: "asc" } } },
    orderBy: { updatedAt: "desc" },
  });
  return jsonSafe(
    rows.map((t) => ({
      id: t.id,
      ticketNumber: t.ticketNumber,
      customerName: t.user.name,
      customerEmail: t.user.email,
      subject: t.subject,
      status: t.status,
      priority: t.priority,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
      messages: t.messages.map((m) => ({ senderType: m.senderType, body: m.body, createdAt: m.createdAt.toISOString() })),
    })),
  );
}