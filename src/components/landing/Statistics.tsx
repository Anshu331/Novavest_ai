"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, motion } from "framer-motion";
import { FadeIn } from "./FadeIn";

function Counter({
  to,
  prefix = "",
  suffix = "",
  decimals = 1,
  active,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  active: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!active || !ref.current) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        if (ref.current) {
          ref.current.textContent = prefix + v.toFixed(decimals) + suffix;
        }
      },
    });
    return controls.stop;
  }, [active, to, prefix, suffix, decimals]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

const stats = [
  {
    label: "Assets Under Management",
    to: 2.4,
    prefix: "$",
    suffix: "B+",
    decimals: 1,
    accent: "from-[#4F8EF7] to-[#6BA3FF]",
    icon: "💎",
  },
  {
    label: "Signal Accuracy",
    to: 94.7,
    suffix: "%",
    decimals: 1,
    accent: "from-[#9B6BFF] to-[#C4A5FF]",
    icon: "🎯",
  },
  {
    label: "Active Users",
    to: 180,
    suffix: "K+",
    decimals: 0,
    accent: "from-[#34d399] to-[#6ee7b7]",
    icon: "👥",
  },
  {
    label: "Avg Annual Return",
    to: 31.2,
    suffix: "%",
    decimals: 1,
    accent: "from-[#fbbf24] to-[#fcd34d]",
    icon: "📈",
  },
];

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--nv-border-faint)] bg-[var(--nv-surface)] p-6 text-center backdrop-blur-[16px] sm:p-8 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[var(--nv-border)] hover:shadow-[var(--nv-shadow-stat)]"
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${stat.accent} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${stat.accent} opacity-[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.14]`}
      />

      <span className="mb-4 inline-block text-2xl" aria-hidden>
        {stat.icon}
      </span>
      <p
        className={`bg-gradient-to-r ${stat.accent} bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl md:text-5xl`}
      >
        <Counter
          to={stat.to}
          prefix={stat.prefix}
          suffix={stat.suffix}
          decimals={stat.decimals}
          active={inView}
        />
      </p>
      <p className="mt-3 text-sm font-medium text-[var(--nv-text-muted)] transition-colors duration-300 group-hover:text-[var(--nv-text-secondary)]">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function Statistics() {
  return (
    <section
      id="statistics"
      className="scroll-mt-20 border-y border-[var(--nv-border-subtle)] bg-[var(--nv-bg-elevated)] px-4 py-16 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-10 text-center sm:mb-14">
            <p className="mb-3 text-xs font-medium tracking-widest text-[#4F8EF7] uppercase sm:text-sm">
              By the numbers
            </p>
            <h2 className="text-2xl font-bold text-[var(--nv-text)] sm:text-3xl md:text-4xl">
              Trusted at institutional scale
            </h2>
            <p className="mx-auto mt-3 max-w-xl px-2 text-sm text-[var(--nv-text-muted)] sm:text-base">
              Real metrics from investors who rely on NovaVest AI every day.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
