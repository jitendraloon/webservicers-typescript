"use client";

import { useEffect, useState } from "react";
import { Headphones, Plus, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Input";
import { Badge, statusTone } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { date } from "@/lib/formatters";
import type { Ticket } from "@/lib/types";

export default function SupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function load() {
    fetch("/api/tickets")
      .then((r) => r.json())
      .then((d) => d.ok && setTickets(d.tickets ?? []))
      .catch(() => setError("Failed to load tickets."));
  }

  useEffect(load, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, message, priority }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) {
        setError(d.error ?? "Could not create ticket.");
        return;
      }
      setOpen(false);
      setSubject("");
      setMessage("");
      setPriority("MEDIUM");
      load();
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support"
        subtitle="Open tickets and track responses from our team."
        actions={<Button size="sm" onClick={() => setOpen(true)}><Plus className="h-3.5 w-3.5" />New ticket</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tickets.length === 0 && (
          <Card className="p-8 md:col-span-2 text-center">
            <Headphones className="h-8 w-8 mx-auto mb-2" style={{ color: "var(--app-muted)" }} />
            <p className="text-sm" style={{ color: "var(--app-muted)" }}>No tickets yet. Open one if you need help.</p>
          </Card>
        )}
        {tickets.map((t) => (
          <Card key={t.id} className="p-5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono text-[11px]" style={{ color: "var(--app-muted)" }}>{t.ticketNumber}</div>
                <h3 className="text-sm font-bold truncate" style={{ color: "var(--app-ink)" }}>{t.subject}</h3>
              </div>
              <Badge tone={statusTone(t.status)}>{t.status.replace(/_/g, " ")}</Badge>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px]" style={{ color: "var(--app-muted)" }}>
              <MessageSquare className="h-3.5 w-3.5" />
              {t.messages?.length ?? 0} message{(t.messages?.length ?? 0) === 1 ? "" : "s"} · {date(t.updatedAt)}
            </div>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Open a support ticket">
        <form onSubmit={submit} className="space-y-4">
          <Input label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
          <Select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </Select>
          <Textarea label="Message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required />
          {error && <p className="text-xs" style={{ color: "var(--app-danger)" }}>{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">{loading ? "Submitting…" : "Submit ticket"}</Button>
        </form>
      </Modal>
    </div>
  );
}