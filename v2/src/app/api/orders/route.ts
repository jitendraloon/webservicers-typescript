import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/validators";
import { parseBody, requireAuth, apiError } from "@/server/api-helpers";
import { db } from "@/server/db";
import { getUserOrders } from "@/server/data";

/** List the current user's orders. */
export async function GET() {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const orders = await getUserOrders(auth.userId);
    return NextResponse.json({ ok: true, orders });
  } catch (err) {
    return apiError(err, "orders");
  }
}

/** Create an order from selected product packages, generate an invoice. */
export async function POST(request: Request) {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const parsed = await parseBody(request, orderSchema);
    if (!parsed.ok) return parsed.response;
    const { items, notes } = parsed.data;
    const currency = parsed.data.currency ?? "USD";

    // Resolve packages and compute totals.
    const packageIds = items.map((i) => i.packageId);
    const packages = await db.productPackage.findMany({
      where: { id: { in: packageIds } },
      include: { product: true },
    });
    if (packages.length !== items.length) {
      return NextResponse.json({ ok: false, error: "One or more selected plans are invalid." }, { status: 400 });
    }

    let total = 0;
    const lineItems = items.map((it) => {
      const pkg = packages.find((p) => p.id === it.packageId)!;
      const quantity = it.quantity ?? 1;
      const lineTotal = Number(pkg.priceCents) * quantity;
      total += lineTotal;
      return { pkg, quantity, unitPriceCents: Number(pkg.priceCents), lineTotal };
    });

    const reference = `ORD-${Date.now().toString(36).toUpperCase()}`;
    const invoiceNumber = `INV-${Date.now().toString(36).toUpperCase()}`;
    const dueAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    const order = await db.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          reference,
          userId: auth.userId,
          currency,
          notes: notes ?? null,
          totalCents: BigInt(total),
        },
      });

      await tx.orderItem.createMany({
        data: lineItems.map((l) => ({
          orderId: created.id,
          productId: l.pkg.productId,
          packageId: l.pkg.id,
          quantity: l.quantity,
          unitPriceCents: BigInt(l.unitPriceCents),
        })),
      });

      const invoice = await tx.invoice.create({
        data: {
          invoiceNumber,
          userId: auth.userId,
          orderId: created.id,
          currency,
          subtotalCents: BigInt(total),
          totalCents: BigInt(total),
          status: "UNPAID",
          dueAt,
        },
      });

      await tx.invoiceItem.createMany({
        data: lineItems.map((l) => ({
          invoiceId: invoice.id,
          description: `${l.pkg.product.name} — ${l.pkg.name}`,
          amountCents: BigInt(l.unitPriceCents),
          quantity: l.quantity,
        })),
      });

      await tx.clientService.createMany({
        data: lineItems.map((l) => ({
          orderId: created.id,
          userId: auth.userId,
          productId: l.pkg.productId,
          packageId: l.pkg.id,
          cycle: l.pkg.billingCycle,
          status: "PENDING" as const,
        })),
      });

      return created;
    });

    await db.notification.create({
      data: {
        userId: auth.userId,
        title: "Order placed",
        body: `Order ${reference} was created. Invoice ${invoiceNumber} is now available.`,
        href: `/dashboard/orders/${order.id}`,
      },
    });

    return NextResponse.json({ ok: true, order: { id: order.id, reference: order.reference } }, { status: 201 });
  } catch (err) {
    return apiError(err, "orders");
  }
}