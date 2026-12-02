import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";

export const metadata: Metadata = {
  title: "LeanCommerce — Websites & Managed Services",
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="brand-gradient min-h-screen antialiased">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}