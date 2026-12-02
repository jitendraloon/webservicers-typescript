"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CreditCard, Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { money, date } from "@/lib/formatters";
import type { BalanceMovement } from "@/lib/types";

interface WalletData {
  balanceCents: number;
  movements: BalanceMovement[];
}

export default function WalletPage() {
  const router = useRouter();
  const [data, setData] = useState<WalletData | null>(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function load() {
    fetch("/api/wallet")
      .then((r) => r.json())
      .then((d) => d.ok && setData(d))
      .catch(() => setError("Failed to load wallet."));
  }

  useEffect(load, []);

  async function topUp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) {
        setError(d.error ?? "Top-up failed.");
        return;
      }
      setAmount("");
      load();
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Wallet" subtitle="Top up your balance and review your ledger." />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-6 bg-gradient-to-br from-[var(--app-accent)] to-[var(--app-surface)]">
            <div className="flex items-center gap-2 text-xs font-medium" style={{ color: "var(--app-muted)" }}>
              <CreditCard className="h-4 w-4" style={{ color: "var(--app-primary)" }} /> Available balance
            </div>
            <div className="mt-2 text-4xl font-extrabold font-mono tabular" style={{ color: "var(--app-ink)" }}>
              {data ? money(data.balanceCents) : "$0.00"}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color: "var(--app-ink)" }}>
              <Plus className="h-4 w-4" style={{ color: "var(--app-primary)" }} /> Add funds
            </h3>
            <form onSubmit={topUp} className="space-y-3">
              <Input label="Amount (USD)" type="number" min="1" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required />
              {error && <p className="text-xs" style={{ color: "var(--app-danger)" }}>{error}</p>}
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Processing…" : "Add to wallet"} <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-3 text-[11px]" style={{ color: "var(--app-muted)" }}>
              Demo checkout — funds are credited instantly. Wire up a live gateway in production.
            </p>
          </Card>
        </div>

        <Card className="p-5 lg:col-span-7">
          <h3 className="text-sm font-bold mb-4" style={{ color: "var(--app-ink)" }}>Transaction history</h3>
          <div className="space-y-2">
            {!data && <p className="text-xs" style={{ color: "var(--app-muted)" }}>Loading…</p>}
            {data?.movements.length === 0 && <p className="text-xs" style={{ color: "var(--app-muted)" }}>No transactions yet.</p>}
            {data?.movements.map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-[var(--app-radius-sm)] border px-3 py-2.5" style={{ borderColor: "var(--app-line)" }}>
                <div>
                  <div className="text-xs font-medium" style={{ color: "var(--app-ink)" }}>{m.description ?? (m.type === "CREDIT" ? "Wallet top-up" : "Payment")}</div>
                  <div className="text-[11px]" style={{ color: "var(--app-muted)" }}>{date(m.createdAt)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={m.type === "CREDIT" ? "success" : "neutral"}>{m.type}</Badge>
                  <span className="font-mono text-xs font-semibold tabular" style={{ color: m.type === "CREDIT" ? "var(--app-success)" : "var(--app-ink)" }}>
                    {m.type === "CREDIT" ? "+" : "−"}{money(m.amountCents, m.currency)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}