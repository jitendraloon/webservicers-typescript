import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { MarketingNav } from "./MarketingNav";

export function Navbar() {
  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 pt-3">
      <div className="mx-auto max-w-6xl">
        <div className="glass-bar flex h-14 items-center justify-between gap-4 rounded-full px-4 sm:px-5">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 no-underline">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg,#4f46e5,#2fbfa0)" }}
            >
              L
            </span>
            <span className="text-[15px] font-bold tracking-tight" style={{ color: "var(--brand-ink)" }}>
              LeanCommerce
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            <Link href="/services" className="rounded-full px-3.5 py-2 text-sm font-medium no-underline transition-colors hover:bg-black/5" style={{ color: "var(--brand-muted)" }}>
              Services
            </Link>
            <Link href="/pricing" className="rounded-full px-3.5 py-2 text-sm font-medium no-underline transition-colors hover:bg-black/5" style={{ color: "var(--brand-muted)" }}>
              Pricing
            </Link>
            <Link href="/about" className="rounded-full px-3.5 py-2 text-sm font-medium no-underline transition-colors hover:bg-black/5" style={{ color: "var(--brand-muted)" }}>
              About
            </Link>
            <Link href="/contact" className="rounded-full px-3.5 py-2 text-sm font-medium no-underline transition-colors hover:bg-black/5" style={{ color: "var(--brand-muted)" }}>
              Contact
            </Link>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link href="/login" className="rounded-full px-3.5 py-2 text-sm font-medium no-underline" style={{ color: "var(--brand-muted)" }}>
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white no-underline"
              style={{ background: "var(--brand-ink)" }}
            >
              Get started
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <MarketingNav />
        </div>
      </div>
    </header>
  );
}