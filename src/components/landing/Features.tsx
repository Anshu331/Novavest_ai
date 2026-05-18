"use client";

import { useRef, type MouseEvent } from "react";
import { FadeIn } from "./FadeIn";
const features = [
  {
    icon: "🧠",
    title: "AI Signal Engine",
    desc: "Machine learning models scan markets 24/7 to surface high-confidence buy and sell signals.",
    accent: "79,142,247",
  },
  {
    icon: "📊",
    title: "Portfolio Analytics",
    desc: "Deep performance metrics, allocation breakdowns, and benchmark comparisons in one view.",
    accent: "155,107,255",
  },
  {
    icon: "⚡",
    title: "Real-Time Alerts",
    desc: "Instant notifications on price moves, risk threshold breaches, and AI signal triggers.",
    accent: "52,211,153",
  },
  {
    icon: "🔒",
    title: "Risk Intelligence",
    desc: "Dynamic risk scoring with drawdown analysis and portfolio stress testing.",
    accent: "251,191,36",
  },
  {
    icon: "🌍",
    title: "Global Markets",
    desc: "Track equities, ETFs, and crypto across US, EU, and APAC markets.",
    accent: "79,142,247",
  },
  {
    icon: "🤖",
    title: "AI Recommendations",
    desc: "Gemini-powered insights tailored to your holdings and risk profile.",
    accent: "155,107,255",
  },
];

function FeatureCard({
  f,
}: {
  f: (typeof features)[number];
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  function onPointerMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--fx-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--fx-y", `${e.clientY - rect.top}px`);
  }

  function onPointerLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.removeProperty("--fx-x");
    el.style.removeProperty("--fx-y");
  }

  const rgb = f.accent;

  return (
    <div
      ref={cardRef}
      onMouseMove={onPointerMove}
      onMouseEnter={onPointerMove}
      onMouseLeave={onPointerLeave}
      className="feature-card group relative h-full cursor-default overflow-hidden rounded-xl border border-[var(--nv-border-faint)] bg-[var(--nv-surface)] p-5 backdrop-blur-[16px] transition-[transform,box-shadow,border-color] duration-300 ease-out sm:p-6 hover:-translate-y-1.5 hover:border-[var(--nv-border)] hover:shadow-[var(--nv-shadow-card)]"
      style={{ "--accent-rgb": rgb } as React.CSSProperties}
    >
      <span
        className="pointer-events-none absolute inset-0 z-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
        style={{
          background: `radial-gradient(200px circle at var(--fx-x, 50%) var(--fx-y, 50%), rgba(${rgb}, 0.35), transparent 75%)`,
        }}
      />
      <span
        className="pointer-events-none absolute inset-0 z-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
        style={{
          background: `radial-gradient(ellipse 100% 70% at 50% 100%, rgba(${rgb}, 0.12), transparent 60%)`,
        }}
      />
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${rgb}, 0.9), transparent)`,
        }}
      />

      <span className="feature-card-icon relative z-10 inline-block text-3xl transition-[transform,filter] duration-300 group-hover:scale-110">
        {f.icon}
      </span>

      <h3 className="relative z-10 mt-4 text-lg font-semibold text-[var(--nv-text)] transition-colors duration-300 group-hover:text-[var(--nv-text)]">
        {f.title}
      </h3>
      <p className="relative z-10 mt-2 text-sm text-[var(--nv-text-muted)] transition-colors duration-300 group-hover:text-[var(--nv-text-secondary)]">
        {f.desc}
      </p>
    </div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-[var(--nv-bg)] px-4 py-16 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="mb-3 text-center text-2xl font-bold text-[var(--nv-text)] sm:mb-4 sm:text-3xl md:text-4xl">
            Everything you need to invest smarter
          </h2>
          <p className="mb-10 text-center text-sm text-[var(--nv-text-muted)] sm:mb-16 sm:text-base">
            Institutional-grade tools, accessible to every investor.
          </p>
        </FadeIn>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.08}>
              <FeatureCard f={f} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
