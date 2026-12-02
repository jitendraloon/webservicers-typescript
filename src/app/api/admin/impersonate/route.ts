import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "node:crypto";
import { getSessionFromCookies } from "@/server/auth/session";
import { db } from "@/server/db";

const IMPERSONATION_COOKIE = "ws_impersonate_user";

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 });
  }
  const role = (session.user as { role?: string }).role;
  if (role !== "ADMIN" && role !== "STAFF") {
    return NextResponse.json({ ok: false, error: "Insufficient role permissions." }, { status: 403 });
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get(IMPERSONATION_COOKIE)?.value;
  if (!raw) {
    return NextResponse.json({ ok: true, isImpersonating: false });
  }

  try {
    const data = JSON.parse(decodeURIComponent(raw));
    return NextResponse.json({ ok: true, isImpersonating: true, customer: data });
  } catch {
    return NextResponse.json({ ok: true, isImpersonating: false });
  }
}

export async function POST(req: NextRequest) {
  // Authenticate the actor from their session — never trust a body-supplied role.
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 });
  }

  const actorRole = (session.user as { role?: string }).role;
  const isAdmin = actorRole === "ADMIN";
  const isStaff = actorRole === "STAFF";
  if (!isAdmin && !isStaff) {
    return NextResponse.json({ ok: false, error: "Insufficient role permissions." }, { status: 403 });
  }

  let body: {
    customerId?: string;
    customerName?: string;
    customerEmail?: string;
    supportPin?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const customerEmail = (body.customerEmail || "").trim().toLowerCase();
  if (!customerEmail) {
    return NextResponse.json({ ok: false, error: "Customer email is required" }, { status: 400 });
  }

  // Resolve the target customer so staff impersonation can be verified against a real PIN.
  const customer = await db.user.findUnique({
    where: { email: customerEmail },
    select: { id: true, name: true, email: true, supportPin: true, status: true },
  });

  if (!customer) {
    return NextResponse.json({ ok: false, error: "Customer not found." }, { status: 404 });
  }
  if (customer.status === "SUSPENDED") {
    return NextResponse.json({ ok: false, error: "Cannot impersonate a suspended account." }, { status: 403 });
  }

  // Non-admin staff must present the customer's actual Support PIN.
  if (!isAdmin) {
    if (!body.supportPin || !customer.supportPin) {
      return NextResponse.json(
        { ok: false, error: "Customer Support PIN is required for staff impersonation." },
        { status: 403 }
      );
    }
    if (!safeEqual(String(body.supportPin).trim(), customer.supportPin)) {
      return NextResponse.json(
        { ok: false, error: "Invalid Support PIN. Access denied for staff account." },
        { status: 403 }
      );
    }
  }

  const impersonationData = {
    customerId: customer.id,
    customerName: customer.name,
    customerEmail: customer.email,
    impersonatedBy: isAdmin ? "Administrator" : "Support Staff",
    startedAt: new Date().toISOString(),
  };

  const cookieStore = await cookies();
  cookieStore.set(IMPERSONATION_COOKIE, encodeURIComponent(JSON.stringify(impersonationData)), {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 86400, // 24 hours
  });

  return NextResponse.json({
    ok: true,
    message: `Impersonation session established for ${customer.email}.`,
    redirect: "/dashboard",
    customer: impersonationData,
  });
}

export async function DELETE() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 });
  }
  const cookieStore = await cookies();
  cookieStore.delete(IMPERSONATION_COOKIE);
  return NextResponse.json({ ok: true, redirect: "/admin/customers" });
}