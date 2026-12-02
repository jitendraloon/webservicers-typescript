import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge, statusTone } from "@/components/ui/Badge";
import { money } from "@/lib/formatters";
import { adminProducts } from "@/server/admin-data";

interface AdminProductRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: string;
  featured: boolean;
  category: string | null;
  packages: { id: string; name: string; priceCents: number; currency: string; billingCycle: string; isPopular: boolean }[];
}

export default async function AdminProductsPage() {
  const products = (await adminProducts()) as unknown as AdminProductRow[];

  return (
    <div className="space-y-6">
      <PageHeader title="Products" subtitle="Service catalog and pricing tiers." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {products.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold" style={{ color: "var(--app-ink)" }}>{p.name}</h3>
                  {p.featured && <Badge tone="primary">Featured</Badge>}
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--app-muted)" }}>{p.description}</p>
              </div>
              <Badge tone={statusTone(p.status)}>{p.status}</Badge>
            </div>
            {p.category && <p className="mt-2 text-[11px]" style={{ color: "var(--app-muted)" }}>Category: {p.category}</p>}
            <div className="mt-4 space-y-2">
              {p.packages.map((pk) => (
                <div key={pk.id} className="flex items-center justify-between rounded-[var(--app-radius-sm)] border px-3 py-2" style={{ borderColor: "var(--app-line)" }}>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{pk.name}</span>
                    {pk.isPopular && <span className="pill" style={{ background: "var(--app-accent)", color: "var(--app-primary)", fontSize: 9 }}>Popular</span>}
                  </div>
                  <span className="font-mono text-xs font-semibold tabular">{money(pk.priceCents, pk.currency)}<span className="text-[10px] font-normal">/{pk.billingCycle.toLowerCase()}</span></span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}