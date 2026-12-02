import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="eyebrow" style={{ color: "var(--brand-indigo)" }}>Contact</span>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight" style={{ color: "var(--brand-ink)" }}>Talk to our team.</h1>
          <p className="mt-4 text-base" style={{ color: "var(--brand-muted)" }}>
            Questions about services, pricing, or onboarding? Send a note and we&apos;ll get back within one business day.
          </p>
          <div className="mt-6 space-y-3 text-sm" style={{ color: "var(--brand-ink)" }}>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" style={{ color: "var(--brand-indigo)" }} />hello@leancommerce.test</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" style={{ color: "var(--brand-indigo)" }} />Remote — worldwide</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form className="soft-card rounded-3xl p-7 space-y-4" action="/contact" method="post">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input className="field" name="name" placeholder="Your name" required />
              <input className="field" name="email" type="email" placeholder="Email address" required />
            </div>
            <input className="field" name="subject" placeholder="Subject" required />
            <textarea className="field" name="message" rows={5} placeholder="How can we help?" required />
            <button type="submit" className="btn btn-primary w-full">
              Send message <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center text-xs" style={{ color: "var(--brand-muted)" }}>
              Prefer to explore first? <Link href="/services" className="font-semibold no-underline" style={{ color: "var(--brand-indigo)" }}>Browse services</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}