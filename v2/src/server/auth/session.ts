import { cookies } from "next/headers";
import { randomToken, sha256 } from "@/server/crypto";
import { db } from "@/server/db";
import { SESSION_COOKIE } from "@/lib/constants";

const TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  status: string;
}

export interface SessionResult {
  session: { id: string; userId: string; expiresAt: Date };
  user: SessionUser;
}

/** Create a DB-backed session and set the HttpOnly cookie. */
export async function createSession(userId: string): Promise<void> {
  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + TTL_SECONDS * 1000);
  await db.session.create({
    data: { userId, tokenHash: sha256(token), expiresAt },
  });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

/** Validate a raw token against the DB. */
export async function validateSession(token: string): Promise<SessionResult | null> {
  if (!token) return null;
  const record = await db.session.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: true },
  });
  if (!record) return null;
  if (record.expiresAt <= new Date()) {
    await db.session.delete({ where: { id: record.id } }).catch(() => undefined);
    return null;
  }
  if (!record.user || record.user.status !== "ACTIVE") return null;
  return {
    session: { id: record.id, userId: record.userId, expiresAt: record.expiresAt },
    user: {
      id: record.user.id,
      name: record.user.name,
      email: record.user.email,
      role: record.user.role as SessionUser["role"],
      status: record.user.status,
    },
  };
}

/** Read + validate the current request's session from cookies. */
export async function currentSession(): Promise<SessionResult | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return validateSession(token);
}

/** Destroy the current session and clear the cookie. */
export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.session.deleteMany({ where: { tokenHash: sha256(token) } }).catch(() => undefined);
  }
  store.delete(SESSION_COOKIE);
}