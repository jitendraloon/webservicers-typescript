import { currentSession, type SessionResult } from "./session";

export class AuthError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "AuthError";
    this.statusCode = statusCode;
  }
}

/** Require a valid session, optionally restricted to a set of roles. */
export async function requireRole(
  roles?: readonly ("USER" | "ADMIN")[],
): Promise<SessionResult> {
  const result = await currentSession();
  if (!result) throw new AuthError("Authentication required.", 401);
  if (roles && !roles.includes(result.user.role)) {
    throw new AuthError("Insufficient permissions.", 403);
  }
  return result;
}