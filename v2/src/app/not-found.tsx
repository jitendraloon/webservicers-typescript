import Link from "next/link";

export default function NotFound() {
  return (
    <div className="brand-gradient min-h-screen flex items-center justify-center px-4">
      <div className="soft-card rounded-3xl p-10 text-center max-w-md">
        <p className="eyebrow" style={{ color: "var(--brand-indigo)" }}>404</p>
        <h1 className="mt-2 text-2xl font-extrabold" style={{ color: "var(--brand-ink)" }}>Page not found</h1>
        <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>The page you are looking for does not exist.</p>
        <Link href="/" className="btn btn-primary mt-6">Back home</Link>
      </div>
    </div>
  );
}