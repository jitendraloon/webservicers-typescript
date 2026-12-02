import { DEFAULT_CURRENCY } from "./constants";

/** Format integer cents as a localized currency string. */
export function money(cents: number | bigint, currency: string = DEFAULT_CURRENCY): string {
  const amount = (typeof cents === "bigint" ? Number(cents) : cents) / 100;
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: (currency || DEFAULT_CURRENCY).toUpperCase(),
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

/** Format a date / ISO string / timestamp. */
export function date(
  value: Date | string | number,
  opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" },
): string {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", opts).format(d);
}

/** Title-case a status like IN_PROGRESS -> In Progress. */
export function humanize(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}