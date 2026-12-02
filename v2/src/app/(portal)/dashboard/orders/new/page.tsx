"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { money } from "@/lib/formatters";
import type { Product } from "@/lib/types";

export default function NewOrderPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Record<string, { packageId: string; quantity: number }>>({});
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .catch(() => setError("Failed to load products."))
      .finally(() => setLoadingProducts(false));
  }, []);

  function toggle(product: Product, packageId: string) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[product.id]?.packageId === packageId) delete next[product.id];
      else next[product.id] = { packageId, quantity: 1 };
      return next;
    });
  }

  function setQty(productId: string, quantity: number) {
    setSelected((prev) => ({ ...prev, [productId]: { ...prev[productId], quantity: Math.max(1, quantity) } }));
  }

  const items = Object.entries(selected).map(([productId, v]) => ({ productId, packageId: v.packageId, quantity: v.quantity }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) {
      setError("Select at least one plan.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, notes }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Could not create order.");
        return;
      }
      router.push(`/dashboard/orders/${data.order.id}`);
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="New order" subtitle="Configure services and place your order." />
      <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-4">
          {loadingProducts && <p className="text-sm" style={{ color: "var(--app-muted)" }}>Loading services…</p>}
          {products.map((p) => (
            <Card key={p.id} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold" style={{ color: "var(--app-ink)" }}>{p.name}</h3>
                  <p className="text-xs" style={{ color: "var(--app-muted)" }}>{p.description}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {p.packages.map((pkg) => {
                  const active = selected[p.id]?.packageId === pkg.id;
                  return (
                    <button
                      type="button"
                      key={pkg.id}
                      onClick={() => toggle(p, pkg.id)}
                      className="rounded-[var(--app-radius)] border p-4 text-left transition-colors"
                      style={active ? { borderColor: "var(--app-primary)", background: "var(--app-accent)" } : { borderColor: "var(--app-line)" }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold" style={{ color: "var(--app-ink)" }}>{pkg.name}</span>
                        {pkg.isPopular && <span className="pill" style={{ background: "var(--app-accent)", color: "var(--app-primary)", fontSize: 9 }}>Popular</span>}
                      </div>
                      <div className="mt-1 text-lg font-extrabold tabular" style={{ color: "var(--app-ink)" }}>{money(pkg.priceCents, pkg.currency)}<span className="text-[11px] font-medium">/mo</span></div>
                    </button>
                  );
                })}
              </div>
              {selected[p.id] && (
                <div className="mt-3 flex items-center gap-2">
                  <label className="text-xs" style={{ color: "var(--app-muted)" }}>Quantity</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={selected[p.id].quantity}
                    onChange={(e) => setQty(p.id, Number(e.target.value))}
                    className="field !w-20"
                  />
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="lg:col-span-4">
          <Card className="p-5 sticky top-20">
            <h3 className="text-sm font-bold mb-3" style={{ color: "var(--app-ink)" }}>Order summary</h3>
            <div className="space-y-2 mb-4">
              {items.length === 0 && <p className="text-xs" style={{ color: "var(--app-muted)" }}>No plans selected.</p>}
              {items.map((it) => {
                const p = products.find((x) => x.id === it.productId);
                const pkg = p?.packages.find((x) => x.id === it.packageId);
                return (
                  <div key={it.productId} className="flex items-center justify-between text-xs">
                    <span style={{ color: "var(--app-ink)" }}>{p?.name} · {pkg?.name} ×{it.quantity}</span>
                    <span className="font-mono tabular">{money((pkg?.priceCents ?? 0) * it.quantity)}</span>
                  </div>
                );
              })}
            </div>
            <textarea
              className="field mb-3"
              rows={3}
              placeholder="Order notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            {error && <p className="text-xs mb-3" style={{ color: "var(--app-danger)" }}>{error}</p>}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Placing…" : "Place order"} <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="mt-3 text-center text-[11px]" style={{ color: "var(--app-muted)" }}>
              An invoice will be generated. <Link href="/dashboard/wallet" className="no-underline" style={{ color: "var(--app-primary)" }}>Add funds</Link>
            </p>
          </Card>
        </div>
      </form>
    </div>
  );
}