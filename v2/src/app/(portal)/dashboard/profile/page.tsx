"use client";

import { useEffect, useState } from "react";
import { User } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";

interface Profile {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) {
          setProfile(d.user);
          setName(d.user.name);
        }
      })
      .catch(() => setError("Failed to load profile."));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) {
        setError(d.error ?? "Update failed.");
        return;
      }
      setProfile(d.user);
      setSaved(true);
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader title="Profile" subtitle="Manage your account details." />

      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <span className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white" style={{ background: "var(--app-primary)" }}>
            <User className="h-6 w-6" />
          </span>
          <div>
            <div className="text-base font-bold" style={{ color: "var(--app-ink)" }}>{profile?.name ?? "Loading…"}</div>
            <div className="text-sm" style={{ color: "var(--app-muted)" }}>{profile?.email}</div>
            {profile && <div className="mt-1"><Badge tone={profile.role === "ADMIN" ? "primary" : "neutral"}>{profile.role}</Badge></div>}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Email" value={profile?.email ?? ""} disabled hint="Email changes require verification." />
          {error && <p className="text-xs" style={{ color: "var(--app-danger)" }}>{error}</p>}
          {saved && <p className="text-xs" style={{ color: "var(--app-success)" }}>Profile updated.</p>}
          <Button type="submit" disabled={loading}>{loading ? "Saving…" : "Save changes"}</Button>
        </form>
      </Card>
    </div>
  );
}