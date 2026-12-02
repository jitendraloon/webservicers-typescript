import { NextResponse } from "next/server";
import { z } from "zod";
import { parseBody, requireAuth, apiError } from "@/server/api-helpers";
import { db } from "@/server/db";
import { walletBalanceCents, getUserMovements } from "@/server/data";

const topUpSchema = z.object({ amount: z.number().positive().max(100000) });

/** Wallet balance + recent movements. */
export async function GET() {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const [balanceCents, movements] = await Promise.all([
      walletBalanceCents(auth.userId),
      getUserMovements(auth.userId),
    ]);
    return NextResponse.json({ ok: true, balanceCents, movements });
  } catch (err) {
    return apiError(err, "wallet");
  }
}

/** Demo top-up: credit the wallet and record a movement. */
export async function POST(request: Request) {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const parsed = await parseBody(request, topUpSchema);
    if (!parsed.ok) return parsed.response;
    const cents = Math.round(parsed.data.amount * 100);

    await db.balanceMovement.create({
      data: {
        userId: auth.userId,
        type: "CREDIT",
        amountCents: BigInt(cents),
        currency: "USD",
        reference: `TOPUP-${Date.now().toString(36).toUpperCase()}`,
        description: "Wallet top-up",
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return apiError(err, "wallet");
  }
}