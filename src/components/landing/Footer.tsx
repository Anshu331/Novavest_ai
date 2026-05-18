import Link from "next/link";
import { FadeIn } from "./FadeIn";

const links = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Statistics", href: "#statistics" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Security", href: "#" },
  ],
  Support: [
    { label: "FAQ", href: "#faq" },
    { label: "Help Center", href: "#faq" },
    { label: "Contact", href: "#" },
    { label: "Status", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[var(--nv-border-subtle)] bg-[var(--nv-bg)] px-4 py-12 sm:px-6 sm:py-16">
      <FadeIn>
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 sm:gap-12 lg:grid-cols-5">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="text-xl font-bold text-[var(--nv-text)]">
                Nova<span className="text-[#4F8EF7]">Vest</span> AI
              </Link>
              <p className="mt-4 text-sm text-[var(--nv-text-muted)]">
                AI-powered wealth management for the modern investor.
              </p>
            </div>
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <h4 className="mb-4 text-sm font-semibold text-[var(--nv-text)]">{title}</h4>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-[var(--nv-text-muted)] hover:text-[var(--nv-text)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 border-t border-[var(--nv-border-subtle)] pt-6 text-center text-xs text-[var(--nv-text-subtle)] sm:mt-12 sm:pt-8">
            © {new Date().getFullYear()} NovaVest AI. All rights reserved. Not
            financial advice.
          </p>
        </div>
      </FadeIn>
    </footer>
  );
}
