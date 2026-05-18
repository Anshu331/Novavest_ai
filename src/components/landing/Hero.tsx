"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const words = ["Invest", "Smarter", "with", "NovaVest", "AI"];

const previewMetrics = [
  { label: "Value", val: "$248,391" },
  { label: "Growth", val: "+18.4%" },
  { label: "Risk", val: "6.2/10" },
  { label: "AI Signals", val: "14" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen scroll-mt-0 overflow-hidden bg-[var(--nv-bg)] px-4 pt-20 pb-32 sm:px-6 sm:pt-24 sm:pb-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(79,142,247,0.18),_transparent_55%)]"
          animate={{ opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_rgba(155,107,255,0.12),_transparent_45%)]"
          animate={{ opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="hero-grid absolute inset-0 opacity-[0.35]" />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-5xl text-center"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        <motion.p
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          className="mb-4 text-sm font-medium tracking-widest text-[#4F8EF7] uppercase"
        >
          AI-Powered Wealth Platform
        </motion.p>

        <h1 className="mb-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-[1.75rem] font-bold leading-tight tracking-tight sm:gap-x-3 sm:text-5xl md:text-7xl">
          {words.map((word) =>
            word === "NovaVest" ? (
              <motion.span
                key={word}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="hero-gradient-text bg-gradient-to-r from-[#4F8EF7] via-[#9B6BFF] to-[#4F8EF7] bg-[length:200%_auto] bg-clip-text text-transparent"
              >
                {word}
              </motion.span>
            ) : (
              <motion.span
                key={word}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="text-[var(--nv-text)]"
              >
                {word}
              </motion.span>
            )
          )}
        </h1>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
          className="mx-auto mb-8 max-w-2xl px-1 text-base leading-relaxed text-[var(--nv-text-soft)] sm:mb-10 sm:text-lg"
        >
          Real-time portfolio analytics, AI signal engine, and risk intelligence
          — built for modern investors.
        </motion.p>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
          className="mx-auto flex w-full max-w-sm flex-col gap-3 px-2 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
        >
          <Link href="/signup" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto">
              Start free trial
            </Button>
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              View demo
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto mt-16 max-w-4xl md:mt-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="hero-preview-card relative overflow-hidden rounded-2xl border border-[var(--nv-border)] p-4 shadow-[0_24px_80px_rgba(79,142,247,0.15)] backdrop-blur-xl sm:p-6"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8EF7]/60 to-transparent" />
          <div className="mb-4 flex flex-col items-start gap-2 border-b border-[var(--nv-border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm font-semibold text-[var(--nv-text)] sm:text-base">Portfolio Overview</span>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 sm:px-3 sm:text-sm">
              +18.4% this month
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {previewMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[var(--nv-border-subtle)] bg-[var(--nv-surface-strong)] p-2 text-center transition-colors duration-300 hover:border-[var(--nv-border)] hover:bg-[var(--nv-surface-hover)] sm:p-3"
              >
                <p className="text-[10px] text-[var(--nv-text-faint)] sm:text-xs">{m.label}</p>
                <p className="mt-1 text-sm font-semibold text-[var(--nv-text)] sm:text-base">{m.val}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <a
        href="#statistics"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[var(--nv-text-subtle)] transition-colors hover:text-[var(--nv-text-secondary)] sm:bottom-8"
        aria-label="Scroll to statistics"
      >
        <span className="text-xs tracking-widest uppercase">Explore</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </a>
    </section>
  );
}
