import { NextResponse } from "next/server";
import { profileSchema } from "@/lib/validators";
import { parseBody, requireAuth, apiError } from "@/server/api-helpers";
import { db } from "@/server/db";

export async function GET() {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const user = await db.user.findUnique({
      where: { id: auth.userId },
      select: { id: true, name: true, email: true, role: true },
    });
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    return apiError(err, "auth/me");
  }
}

export async function PATCH(request: Request) {
  try {
    const auth = await requireAuth();
    if (!auth.ok) return auth.response;
    const parsed = await parseBody(request, profileSchema);
    if (!parsed.ok) return parsed.response;
    const user = await db.user.update({
      where: { id: auth.userId },
      data: { name: parsed.data.name },
      select: { id: true, name: true, email: true, role: true },
    });
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    return apiError(err, "auth/me");
  }
}