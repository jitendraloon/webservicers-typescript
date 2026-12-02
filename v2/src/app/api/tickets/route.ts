import { NextResponse } from "next/server";
import { ticketSchema } from "@/lib/validators";
import { parseBody, requireAuth, apiError } from "@/server/api-helpers";
import { db } from "@/server/db";
import { getUserTickets } from "@/server/data";

/** List the current user's tickets. */
export async function GET() {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const tickets = await getUserTickets(auth.userId);
    return NextResponse.json({ ok: true, tickets });
  } catch (err) {
    return apiError(err, "tickets");
  }
}

/** Open a new support ticket. */
export async function POST(request: Request) {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const parsed = await parseBody(request, ticketSchema);
    if (!parsed.ok) return parsed.response;
    const { subject, message, priority } = parsed.data;

    const ticketNumber = `TKT-${Date.now().toString(36).toUpperCase()}`;
    const ticket = await db.ticket.create({
      data: {
        ticketNumber,
        userId: auth.userId,
        subject,
        priority,
        status: "OPEN",
        messages: { create: { senderId: auth.userId, senderType: "USER", body: message } },
      },
    });

    await db.notification.create({
      data: {
        userId: auth.userId,
        title: "Ticket created",
        body: `Your ticket ${ticketNumber} has been created.`,
        href: "/dashboard/support",
      },
    });

    return NextResponse.json({ ok: true, ticket: { id: ticket.id, ticketNumber } }, { status: 201 });
  } catch (err) {
    return apiError(err, "tickets");
  }
}