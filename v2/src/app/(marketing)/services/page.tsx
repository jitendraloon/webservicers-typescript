import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
      <div className="max-w-2xl">
        <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>Services</span>
        <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>
          Productized services, one invoice.
        </h1>
        <p className="mt-4 text-lg" style={{ color: "var(--brand-muted)" }}>
          Choose the channels you need. Activate more as you scale — no retainers, no lock-in.
        </p>
      </div>

      <div className="mt-12 space-y-8">
        {SERVICES.map((s) => (
          <div key={s.slug} className="soft-card rounded-3xl p-7 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="pill" style={{ background: "var(--brand-indigo-soft)", color: "var(--brand-indigo)" }}>{s.category}</span>
                <h2 className="mt-3 text-2xl font-bold" style={{ color: "var(--brand-ink)" }}>{s.name}</h2>
                <p className="mt-2 font-medium" style={{ color: "var(--brand-ink)" }}>{s.tagline}</p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--brand-muted)" }}>{s.description}</p>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs" style={{ color: "var(--brand-ink)" }}>
                      <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: "var(--app-success)" }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs" style={{ color: "var(--brand-muted)" }}>Starting at</p>
                <p className="text-3xl font-extrabold tabular" style={{ color: "var(--brand-ink)" }}>${s.plans[0].priceUsd}<span className="text-base font-medium">/mo</span></p>
                <Link href={`/services/${s.slug}`} className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white no-underline" style={{ background: "var(--brand-ink)" }}>
                  Explore {s.shortName} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}