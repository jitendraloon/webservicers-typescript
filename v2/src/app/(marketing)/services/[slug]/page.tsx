import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getService, SERVICES } from "@/data/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return <ServiceDetail params={params} />;
}

async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
      <div className="max-w-3xl">
        <span className="pill" style={{ background: "var(--brand-indigo-soft)", color: "var(--brand-indigo)" }}>{service.category}</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>{service.name}</h1>
        <p className="mt-4 text-lg font-medium" style={{ color: "var(--brand-ink)" }}>{service.tagline}</p>
        <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--brand-muted)" }}>{service.description}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <h2 className="text-lg font-bold mb-4" style={{ color: "var(--brand-ink)" }}>What&apos;s included</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.highlights.map((h) => (
              <li key={h} className="soft-card rounded-xl p-4 flex items-start gap-2.5 text-sm" style={{ color: "var(--brand-ink)" }}>
                <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "var(--app-success)" }} />
                {h}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <div className="space-y-3">
            {service.plans.map((p) => (
              <div key={p.name} className="soft-card rounded-2xl p-5" style={p.popular ? { borderColor: "var(--brand-indigo)" } : undefined}>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold" style={{ color: "var(--brand-ink)" }}>{p.name}</h3>
                  {p.popular && <span className="pill" style={{ background: "var(--brand-indigo-soft)", color: "var(--brand-indigo)" }}>Popular</span>}
                </div>
                <p className="mt-1 text-2xl font-extrabold tabular" style={{ color: "var(--brand-ink)" }}>${p.priceUsd}<span className="text-sm font-medium">/mo</span></p>
                <ul className="mt-3 space-y-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs" style={{ color: "var(--brand-muted)" }}>
                      <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: "var(--app-success)" }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/register" className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white no-underline" style={{ background: "var(--brand-ink)" }}>
          Start {service.shortName} plan <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/services" className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm font-semibold no-underline" style={{ borderColor: "var(--brand-line)", color: "var(--brand-ink)" }}>
          All services
        </Link>
      </div>
    </div>
  );
}