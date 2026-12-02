import fs from "node:fs";
import path from "node:path";

let loaded = false;

/**
 * Load environment variables from .env / .env.local into process.env.
 * Mirrors the reference app's runtime loader concept, written fresh.
 */
export function ensureEnvLoaded(force = false): void {
  if (!force && loaded && process.env.DATABASE_URL && process.env.SESSION_SECRET) {
    return;
  }
  const root = process.cwd();
  for (const name of [".env.local", ".env"]) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const eq = t.indexOf("=");
      if (eq <= 0) continue;
      const key = t.slice(0, eq).trim();
      let val = t.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (force || !process.env[key]) process.env[key] = val;
    }
  }
  loaded = true;
}

ensureEnvLoaded();