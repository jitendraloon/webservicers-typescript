import { PrismaClient } from "@prisma/client";
import { ensureEnvLoaded } from "./env";

ensureEnvLoaded();

const globalForDb = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  activeUrl: string | undefined;
};

/** Create or reuse a PrismaClient singleton bound to the current DATABASE_URL. */
export function getDb(): PrismaClient {
  ensureEnvLoaded();
  const url = process.env.DATABASE_URL;
  if (globalForDb.prisma && globalForDb.activeUrl === url) {
    return globalForDb.prisma;
  }
  const client = new PrismaClient({
    ...(url ? { datasources: { db: { url } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
  globalForDb.prisma = client;
  globalForDb.activeUrl = url;
  return client;
}

/** Proxy that forwards every property access to the active client. */
export const db = new Proxy({} as PrismaClient, {
  get(_t, prop) {
    const client = getDb();
    const value = (client as any)[prop];
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export default db;