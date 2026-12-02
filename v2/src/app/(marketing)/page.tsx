import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles, TrendingUp, Zap } from "lucide-react";
import { SERVICES } from "@/data/services";

const STATS = [
  { label: "Services", value: "3", note: "Presence & growth" },
  { label: "Launch", value: "7 Days", note: "Kickoff to live" },
  { label: "Billing", value: "1 Invoice", note: "No lock-in" },
  { label: "Ownership", value: "100%", note: "Yours to keep" },
];

const FAQS = [
  {
    q: "How is this different from a traditional agency?",
    a: "Agencies charge opaque retainers and lock you into long contracts. We give you productized services on one transparent monthly invoice with a self-serve dashboard.",
  },
  {
    q: "Can I start with one service and add more later?",
    a: "Yes. Most customers start with one core service and activate additional ones as they scale.",
  },
  {
    q: "Do I own my website and accounts?",
    a: "100%. Every domain, codebase, and account stays in your name with full admin ownership.",
  },
];

export default function HomePage() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="glass-bar inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium" style={{ color: "var(--brand-ink)" }}>
              <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--brand-indigo)" }} />
              Websites, SEO & local growth — one platform
            </div>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.05] tracking-tight" style={{ color: "var(--brand-ink)" }}>
              Websites and growth <span className="text-gradient">engineered to compound.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed max-w-2xl" style={{ color: "var(--brand-muted)" }}>
              Launch a fast website, capture search demand, and own your local map presence — all from one team and one predictable monthly plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white no-underline shadow-sm" style={{ background: "var(--brand-ink)" }}>
                Explore services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full border bg-white/80 px-6 py-3.5 text-sm font-semibold no-underline" style={{ borderColor: "var(--brand-line)", color: "var(--brand-ink)" }}>
                Get started
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs" style={{ color: "var(--brand-muted)" }}>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" style={{ color: "var(--app-success)" }} />No lock-in</span>
              <span className="inline-flex items-center gap-1.5"><Zap className="h-4 w-4" style={{ color: "var(--brand-indigo)" }} />Launch in 7 days</span>
              <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" style={{ color: "var(--app-success)" }} />Full ownership</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="soft-card rounded-3xl p-6">
              <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--brand-line)" }}>
                <span className="eyebrow" style={{ color: "var(--brand-muted)" }}>Featured service</span>
                <span className="pill" style={{ background: "var(--brand-indigo-soft)", color: "var(--brand-indigo)" }}>Presence</span>
              </div>
              <div className="mt-5 rounded-2xl border p-5" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-bold" style={{ color: "var(--brand-ink)" }}>Business Website</h2>
                <p className="text-sm mt-1" style={{ color: "var(--brand-muted)" }}>From $49/mo</p>
                <ul className="mt-4 space-y-2">
                  {SERVICES[0].highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs" style={{ color: "var(--brand-ink)" }}>
                      <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: "var(--app-success)" }} />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link href="/services/business-website" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold no-underline" style={{ color: "var(--brand-indigo)" }}>
                  Explore website <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="soft-card rounded-2xl p-6">
              <p className="eyebrow" style={{ color: "var(--brand-muted)" }}>{s.label}</p>
              <p className="mt-2 text-3xl font-extrabold tracking-tight tabular" style={{ color: "var(--brand-ink)" }}>{s.value}</p>
              <p className="mt-1 text-xs" style={{ color: "var(--brand-muted)" }}>{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>The stack</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>Everything you need to grow</h2>
          </div>
          <Link href="/services" className="text-sm font-bold no-underline" style={{ color: "var(--brand-indigo)" }}>View all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="soft-card rounded-3xl p-7 no-underline flex flex-col justify-between group">
              <div>
                <span className="pill" style={{ background: "var(--brand-indigo-soft)", color: "var(--brand-indigo)" }}>{s.category}</span>
                <h3 className="mt-3 text-xl font-bold group-hover:opacity-80" style={{ color: "var(--brand-ink)" }}>{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--brand-muted)" }}>{s.tagline}</p>
              </div>
              <p className="mt-5 text-sm font-bold tabular" style={{ color: "var(--brand-ink)" }}>From ${s.plans[0].priceUsd}/mo</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>FAQ</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>Answers before you launch</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="soft-card rounded-2xl p-5">
              <summary className="cursor-pointer text-base font-semibold" style={{ color: "var(--brand-ink)" }}>{f.q}</summary>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--brand-muted)" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="soft-card rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>Ready to grow</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>Launch your growth stack this week.</h2>
            <p className="mt-3 text-base" style={{ color: "var(--brand-muted)" }}>Pick a single service from $39/mo or combine them on one predictable invoice.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white no-underline" style={{ background: "var(--brand-ink)" }}>
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm font-semibold no-underline" style={{ borderColor: "var(--brand-line)", color: "var(--brand-ink)" }}>
              Compare pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}