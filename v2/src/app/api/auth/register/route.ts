import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validators";
import { parseBody, apiError } from "@/server/api-helpers";
import { hashPassword } from "@/server/auth/password";
import { createSession } from "@/server/auth/session";
import { db } from "@/server/db";

export async function POST(request: Request) {
  try {
    const parsed = await parseBody(request, registerSchema);
    if (!parsed.ok) return parsed.response;
    const { name, email, password } = parsed.data;

    const existing = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) {
      return NextResponse.json({ ok: false, error: "An account with this email already exists." }, { status: 409 });
    }

    const user = await db.user.create({
      data: { name, email, passwordHash: await hashPassword(password), role: "USER" },
      select: { id: true, name: true, email: true, role: true },
    });

    await createSession(user.id);
    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (err) {
    return apiError(err, "auth/register");
  }
}