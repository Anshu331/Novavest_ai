"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { FadeIn } from "./FadeIn";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    price: 29,
    desc: "For individual investors getting started.",
    features: ["5 AI signals/day", "Basic analytics", "Email alerts"],
  },
  {
    name: "Pro",
    price: 99,
    desc: "For serious investors who want an edge.",
    features: [
      "Unlimited AI signals",
      "Advanced analytics",
      "Real-time alerts",
      "Risk intelligence",
    ],
  },
  {
    name: "Institutional",
    price: 499,
    desc: "For teams and family offices.",
    features: [
      "Everything in Pro",
      "Multi-user access",
      "API access",
      "Dedicated support",
    ],
  },
];

const MIDDLE_INDEX = 1; // Pro — "Most Popular" stays here only
const DEFAULT_ACTIVE = MIDDLE_INDEX;

const SPOTLIGHT =
  "radial-gradient(220px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(155,107,255,0.5), transparent 80%)";
const TOP_WASH =
  "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(155,107,255,0.35), transparent 65%)";

function PricingCard({
  tier,
  index,
  isActive,
  onActivate,
}: {
  tier: (typeof tiers)[number];
  index: number;
  isActive: boolean;
  onActivate: (index: number) => void;
}) {
  const isMiddle = index === MIDDLE_INDEX;
  const cardRef = useRef<HTMLElement>(null);

  function setGlowPosition(e: MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  function clearGlow() {
    const el = cardRef.current;
    if (!el) return;
    el.style.removeProperty("--mouse-x");
    el.style.removeProperty("--mouse-y");
  }

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onMouseMove={setGlowPosition}
      onMouseEnter={(e) => {
        setGlowPosition(e);
        onActivate(index);
      }}
      onFocus={() => onActivate(index)}
      onClick={() => onActivate(index)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate(index);
        }
      }}
      onMouseLeave={clearGlow}
      className={cn(
        "group relative flex h-full cursor-pointer flex-col rounded-xl border bg-[var(--nv-surface)] p-5 transition-all duration-500 ease-out sm:p-8",
        isMiddle && "pt-12 sm:pt-14",
        isActive
          ? "z-10 border-2 border-[#9B6BFF] shadow-[0_0_50px_rgba(155,107,255,0.55),0_0_80px_rgba(79,142,247,0.2)] md:scale-[1.03]"
          : "scale-100 border-[var(--nv-border)] opacity-80 hover:border-[#c9a8ff] hover:shadow-[0_0_40px_rgba(155,107,255,0.35)]"
      )}
    >
      <span
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-xl"
        aria-hidden
      >
        <span
          className={cn(
            "absolute inset-0 transition-opacity duration-300",
            isActive ? "opacity-50" : "opacity-0 group-hover:opacity-100"
          )}
          style={{ background: SPOTLIGHT }}
        />
        <span
          className={cn(
            "absolute inset-0 transition-opacity duration-300",
            isActive ? "opacity-60" : "opacity-0 group-hover:opacity-100"
          )}
          style={{ background: TOP_WASH }}
        />
        <span
          className={cn(
            "absolute inset-x-8 top-0 h-px transition-opacity duration-300",
            isActive ? "opacity-80" : "opacity-0 group-hover:opacity-100"
          )}
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
          }}
        />
      </span>

      {isMiddle && (
        <span className="pointer-events-none absolute left-1/2 top-4 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#9B6BFF] px-5 py-1.5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_0_28px_rgba(155,107,255,0.85)] ring-2 ring-white/30">
          Most Popular
        </span>
      )}

      <h3 className="relative z-10 text-xl font-semibold text-[var(--nv-text)]">
        {tier.name}
      </h3>
      <p className="relative z-10 mt-2 text-sm text-[var(--nv-text-muted)]">{tier.desc}</p>
      <p className="relative z-10 mt-6 text-4xl font-bold text-[var(--nv-text)]">
        ${tier.price}
        <span className="text-base font-normal text-[var(--nv-text-muted)]">/mo</span>
      </p>
      <ul className="relative z-10 mt-8 flex-1 space-y-3">
        {tier.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-[var(--nv-text-secondary)]">
            <span className="text-emerald-400">✓</span> {f}
          </li>
        ))}
      </ul>
      <Link
        href="/signup"
        className="relative z-10 mt-8 block cursor-pointer"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          className="w-full cursor-pointer touch-manipulation"
          variant={isActive ? "default" : "outline"}
        >
          Get started
        </Button>
      </Link>
    </article>
  );
}

export function Pricing() {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_ACTIVE);

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-[var(--nv-bg-elevated)] px-4 py-16 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="mb-3 text-center text-2xl font-bold text-[var(--nv-text)] sm:mb-4 sm:text-3xl">
            Simple, transparent pricing
          </h2>
          <p className="mb-10 text-center text-sm text-[var(--nv-text-muted)] sm:mb-16 sm:text-base">
            Start free. Upgrade when you&apos;re ready.
          </p>
        </FadeIn>
        <div
          className="grid gap-6 sm:gap-8 md:grid-cols-3"
          onMouseLeave={() => setActiveIndex(DEFAULT_ACTIVE)}
        >
          {tiers.map((tier, i) => (
            <FadeIn key={tier.name} delay={i * 0.1} className="h-full">
              <PricingCard
                tier={tier}
                index={i}
                isActive={activeIndex === i}
                onActivate={setActiveIndex}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
