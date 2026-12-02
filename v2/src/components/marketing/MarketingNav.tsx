"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Mobile hamburger + slide-down menu. */
export function MarketingNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
        style={{ color: "var(--brand-ink)" }}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full mt-2.5 rounded-3xl border p-4 shadow-xl" style={{ background: "rgba(255,255,255,0.97)", borderColor: "var(--brand-line)" }}>
          <div className="flex flex-col">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium no-underline hover:bg-black/5"
                style={{ color: "var(--brand-ink)" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t pt-3" style={{ borderColor: "var(--brand-line)" }}>
            <Link href="/login" onClick={() => setOpen(false)} className="rounded-full border px-4 py-2.5 text-center text-sm font-medium no-underline" style={{ borderColor: "var(--brand-line)", color: "var(--brand-ink)" }}>
              Sign in
            </Link>
            <Link href="/register" onClick={() => setOpen(false)} className="rounded-full px-4 py-2.5 text-center text-sm font-semibold text-white no-underline" style={{ background: "var(--brand-ink)" }}>
              Get started
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}