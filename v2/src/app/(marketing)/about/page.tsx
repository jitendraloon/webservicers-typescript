import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14">
      <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>About</span>
      <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>
        A lean team for websites and growth.
      </h1>
      <p className="mt-5 text-lg leading-relaxed" style={{ color: "var(--brand-muted)" }}>
        We productize the services small businesses actually need — websites, SEO, and local listings — and deliver them on one transparent monthly invoice with a self-serve dashboard.
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { t: "Transparent", d: "Clear pricing and one invoice. No surprise retainers." },
          { t: "Fast", d: "Launch in days with a focused, proven process." },
          { t: "Yours", d: "Full ownership of every domain, codebase and account." },
        ].map((v) => (
          <div key={v.t} className="soft-card rounded-2xl p-6">
            <h3 className="text-base font-bold" style={{ color: "var(--brand-ink)" }}>{v.t}</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>{v.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/services" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white no-underline" style={{ background: "var(--brand-ink)" }}>
          Explore services <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm font-semibold no-underline" style={{ borderColor: "var(--brand-line)", color: "var(--brand-ink)" }}>
          Contact us
        </Link>
      </div>
    </div>
  );
}