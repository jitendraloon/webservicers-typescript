import { NextResponse } from "next/server";
import type { z } from "zod";
import { AuthError } from "@/server/auth/rbac";
import { currentSession } from "@/server/auth/session";

/** Parse + Zod-validate a JSON body. */
export async function parseBody<T>(
  request: Request,
  schema: z.ZodType<T>,
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { ok: false, response: NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 }) };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
        { status: 400 },
      ),
    };
  }
  return { ok: true, data: parsed.data };
}

/** Require auth; returns session or an early NextResponse. */
export async function requireAuth(
  roles?: readonly ("USER" | "ADMIN")[],
): Promise<{ ok: true; userId: string; role: "USER" | "ADMIN" } | { ok: false; response: NextResponse }> {
  try {
    const result = await currentSession();
    if (!result) {
      return { ok: false, response: NextResponse.json({ ok: false, error: "Authentication required." }, { status: 401 }) };
    }
    if (roles && !roles.includes(result.user.role)) {
      return { ok: false, response: NextResponse.json({ ok: false, error: "Insufficient permissions." }, { status: 403 }) };
    }
    return { ok: true, userId: result.user.id, role: result.user.role };
  } catch (err) {
    if (err instanceof AuthError) {
      return { ok: false, response: NextResponse.json({ ok: false, error: err.message }, { status: err.statusCode }) };
    }
    return { ok: false, response: NextResponse.json({ ok: false, error: "Unable to verify session." }, { status: 500 }) };
  }
}

/** Convert BigInt values to JSON-safe numbers/strings. */
export function jsonSafe<T>(value: T): T {
  if (typeof value === "bigint") {
    const n = Number(value);
    return (Number.isSafeInteger(n) ? n : value.toString()) as unknown as T;
  }
  if (Array.isArray(value)) return value.map(jsonSafe) as unknown as T;
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = jsonSafe(v);
    return out as T;
  }
  return value;
}

/** Standard error mapper. */
export function apiError(err: unknown, context: string): NextResponse {
  if (err instanceof AuthError) {
    return NextResponse.json({ ok: false, error: err.message }, { status: err.statusCode });
  }
  console.error(`[${context}]`, err);
  return NextResponse.json({ ok: false, error: "Internal server error." }, { status: 500 });
}