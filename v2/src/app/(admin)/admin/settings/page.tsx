import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const SETTINGS = [
  { key: "general", title: "General", desc: "Store name, contact email, and locale." },
  { key: "payments", title: "Payments", desc: "Gateway credentials and accepted currencies." },
  { key: "notifications", title: "Notifications", desc: "Email templates and alert preferences." },
];

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Platform configuration (read-only preview)." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SETTINGS.map((s) => (
          <Card key={s.key} className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold" style={{ color: "var(--app-ink)" }}>{s.title}</h3>
              <Badge tone="neutral">Preview</Badge>
            </div>
            <p className="mt-2 text-xs" style={{ color: "var(--app-muted)" }}>{s.desc}</p>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h3 className="text-sm font-bold mb-2" style={{ color: "var(--app-ink)" }}>Environment</h3>
        <div className="space-y-1.5 text-xs font-mono" style={{ color: "var(--app-muted)" }}>
          <div>APP_URL: {process.env.APP_URL ?? "http://localhost:3000"}</div>
          <div>NODE_ENV: {process.env.NODE_ENV ?? "development"}</div>
          <div>DATABASE: {process.env.DATABASE_URL ? "configured" : "missing"}</div>
        </div>
      </Card>
    </div>
  );
}