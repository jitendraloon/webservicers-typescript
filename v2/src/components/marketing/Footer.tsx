import Link from "next/link";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Business Website", href: "/services/business-website" },
      { label: "Managed SEO", href: "/services/managed-seo" },
      { label: "Local Listings", href: "/services/local-listings" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Register", href: "/register" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--brand-line)", background: "rgba(255,255,255,0.6)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg,#4f46e5,#2fbfa0)" }}>
                L
              </span>
              <span className="text-base font-bold tracking-tight" style={{ color: "var(--brand-ink)" }}>
                LeanCommerce
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--brand-muted)" }}>
              Websites, plans and managed services on one predictable monthly invoice — with a clean client portal and admin console.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow mb-4" style={{ color: "var(--brand-ink)" }}>{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm no-underline transition-colors hover:opacity-70" style={{ color: "var(--brand-muted)" }}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t pt-6 text-xs" style={{ borderColor: "var(--brand-line)", color: "var(--brand-muted)" }}>
          <p>© {new Date().getFullYear()} LeanCommerce. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:opacity-70">Support</Link>
            <Link href="/pricing" className="hover:opacity-70">Pricing</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}