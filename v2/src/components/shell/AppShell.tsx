"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, Moon, Sun, X } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface NavGroup {
  label: string;
  items: NavLink[];
}

export interface ShellProps {
  brand: string;
  brandMark: string;
  contextLabel: string;
  groups: NavGroup[];
  homeHref: string;
  accountName: string;
  accountMeta: string;
  children: React.ReactNode;
}

/** Shared workspace shell (sidebar + topbar + content) for portal & admin. */
export function AppShell({
  brand,
  brandMark,
  contextLabel,
  groups,
  homeHref,
  accountName,
  accountMeta,
  children,
}: ShellProps) {
  const pathname = usePathname() || homeHref;
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = localStorage.getItem("lc_theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("lc_theme", theme);
  }, [theme]);

  const isActive = (href: string) =>
    href === homeHref ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  const nav = (
    <nav className="flex-1 overflow-y-auto space-y-4 pr-0.5">
      {groups.map((g) => (
        <div key={g.label} className="space-y-0.5">
          <div className="px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider" style={{ color: "var(--app-muted)" }}>
            {g.label}
          </div>
          <ul className="space-y-0.5">
            {g.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-[var(--app-radius-sm)] px-2.5 py-1.5 text-[13px] font-medium no-underline transition-colors"
                    style={
                      active
                        ? { background: "var(--app-accent)", color: "var(--app-primary)" }
                        : { color: "var(--app-muted)" }
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  const brandBlock = (
    <div className="flex items-center gap-2.5 px-2 py-1.5 mb-3">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white"
        style={{ background: "linear-gradient(135deg,#4f46e5,#2fbfa0)" }}
      >
        {brandMark}
      </span>
      <div className="min-w-0 leading-tight">
        <div className="truncate text-[13px] font-bold" style={{ color: "var(--app-ink)" }}>{brand}</div>
        <span className="pill" style={{ background: "var(--app-accent)", color: "var(--app-primary)", fontSize: 9 }}>{contextLabel}</span>
      </div>
    </div>
  );

  return (
    <div className="app-grid">
      <aside className="app-rail" aria-label="Sidebar">
        {brandBlock}
        {nav}
        <div className="mt-2 pt-3 border-t space-y-1" style={{ borderColor: "var(--app-line)" }}>
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 rounded-[var(--app-radius-sm)] px-2 py-1.5 no-underline hover:bg-[var(--app-accent)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ background: "var(--app-primary)" }}>
              {accountName.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[12px] font-semibold" style={{ color: "var(--app-ink)" }}>{accountName}</div>
              <div className="truncate text-[10.5px]" style={{ color: "var(--app-muted)" }}>{accountMeta}</div>
            </div>
          </Link>
        </div>
      </aside>

      <header className="app-bar">
        <div className="flex items-center gap-2.5 min-w-0">
          <button type="button" onClick={() => setMobileOpen(true)} className="btn btn-ghost btn-sm !px-2 lg:hidden" aria-label="Open menu">
            <Menu className="h-4 w-4" />
          </button>
          <nav className="flex items-center gap-1.5 text-[13px] min-w-0" aria-label="Breadcrumb">
            <Link href={homeHref} className="font-medium no-underline shrink-0" style={{ color: "var(--app-muted)" }}>
              {contextLabel}
            </Link>
            <span style={{ color: "var(--app-line)" }}>/</span>
            <span className="font-semibold truncate" style={{ color: "var(--app-ink)" }}>
              {titleFromPath(pathname, homeHref)}
            </span>
          </nav>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            className="btn btn-ghost btn-sm !px-2"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button type="button" onClick={signOut} className="btn btn-outline btn-sm">
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </header>

      <main className="app-main">{children}</main>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0" style={{ background: "rgba(15,20,32,0.45)" }} onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col p-3" style={{ background: "var(--app-surface)", borderRight: "1px solid var(--app-line)" }}>
            <button type="button" onClick={() => setMobileOpen(false)} className="btn btn-ghost btn-sm !px-2 self-end" aria-label="Close menu">
              <X className="h-4 w-4" />
            </button>
            {brandBlock}
            {nav}
          </div>
        </div>
      )}
    </div>
  );
}

function titleFromPath(pathname: string, homeHref: string): string {
  if (pathname === homeHref) return "Overview";
  const seg = pathname.split("/").filter(Boolean);
  const last = seg[seg.length - 1] || "Overview";
  return last
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}