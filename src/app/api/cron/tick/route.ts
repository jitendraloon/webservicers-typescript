import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { runCronTick } from "@/server/cron/tick";

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  // Fail closed: if no secret is configured, refuse to run rather than allowing open access.
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "Cron endpoint is not configured (CRON_SECRET missing)." },
      { status: 503 }
    );
  }

  const provided =
    request.headers.get("x-cron-secret") ||
    new URL(request.url).searchParams.get("secret") ||
    "";

  if (!safeEqual(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized cron tick" }, { status: 401 });
  }

  try {
    const result = await runCronTick();
    return NextResponse.json({ ok: true, result, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error("[api/cron/tick] Error:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Cron tick failed" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  return POST(request);
}
