import Link from "next/link";
import { Check } from "lucide-react";
import { SERVICES } from "@/data/services";

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
      <div className="max-w-2xl">
        <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>Pricing</span>
        <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>
          Simple plans, one invoice.
        </h1>
        <p className="mt-4 text-lg" style={{ color: "var(--brand-muted)" }}>
          Every service has three tiers. Start small and scale — cancel anytime.
        </p>
      </div>

      <div className="mt-12 space-y-14">
        {SERVICES.map((s) => (
          <div key={s.slug}>
            <h2 className="text-xl font-bold mb-5" style={{ color: "var(--brand-ink)" }}>{s.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {s.plans.map((p) => (
                <div
                  key={p.name}
                  className="soft-card rounded-3xl p-7 flex flex-col"
                  style={p.popular ? { borderColor: "var(--brand-indigo)", boxShadow: "0 14px 40px rgba(79,70,229,0.12)" } : undefined}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold" style={{ color: "var(--brand-ink)" }}>{p.name}</h3>
                    {p.popular && <span className="pill" style={{ background: "var(--brand-indigo-soft)", color: "var(--brand-indigo)" }}>Popular</span>}
                  </div>
                  <p className="mt-3 text-4xl font-extrabold tabular" style={{ color: "var(--brand-ink)" }}>${p.priceUsd}<span className="text-base font-medium">/mo</span></p>
                  <ul className="mt-5 space-y-2 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm" style={{ color: "var(--brand-muted)" }}>
                        <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--app-success)" }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/register"
                    className="mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold no-underline"
                    style={p.popular ? { background: "var(--brand-ink)", color: "#fff" } : { border: "1px solid var(--brand-line)", color: "var(--brand-ink)" }}
                  >
                    Choose {p.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}