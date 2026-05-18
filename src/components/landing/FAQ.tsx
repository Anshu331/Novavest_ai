"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "./FadeIn";

const faqs = [
  {
    q: "How does the AI signal engine work?",
    a: "Our models analyze price action, fundamentals, and sentiment across global markets to generate BUY, SELL, and HOLD signals with confidence scores.",
  },
  {
    q: "Is my financial data secure?",
    a: "Yes. We use industry-standard encryption, JWT auth in httpOnly cookies, and never store brokerage credentials.",
  },
  {
    q: "Can I connect my brokerage account?",
    a: "Brokerage integration is on our roadmap. Currently we support manual portfolio tracking with realistic demo data.",
  },
  {
    q: "What markets do you support?",
    a: "US equities, major ETFs, and select crypto assets. Global market expansion is planned for Q3.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — start with our Starter plan free for 14 days. No credit card required.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-[var(--nv-bg)] px-4 py-16 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <h2 className="mb-8 text-center text-2xl font-bold text-[var(--nv-text)] sm:mb-12 sm:text-3xl">
            Frequently asked questions
          </h2>
        </FadeIn>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FadeIn key={faq.q} delay={i * 0.05}>
              <div className="group overflow-hidden rounded-xl border border-[var(--nv-border)] bg-[var(--nv-surface)] transition-[border-color,background-color,box-shadow] duration-300 hover:border-[#4F8EF7]/30 hover:bg-[var(--nv-surface-hover)] hover:shadow-[0_4px_24px_rgba(79,142,247,0.12)]">
                <button
                  type="button"
                  className="flex w-full cursor-pointer touch-manipulation items-start justify-between gap-3 px-4 py-4 text-left text-[var(--nv-text)] transition-colors duration-300 hover:text-[var(--nv-text)] active:bg-[var(--nv-surface-strong)] sm:items-center sm:px-6"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="min-w-0 flex-1 text-sm font-medium sm:text-base">
                    {faq.q}
                  </span>
                  <span
                    className={`text-xl transition-colors duration-300 ${
                      open === i
                        ? "text-[#4F8EF7]"
                        : "text-[var(--nv-text-muted)] group-hover:text-[#4F8EF7]/80"
                    }`}
                  >
                    {open === i ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-4 pb-4 text-sm text-[var(--nv-text-soft)] sm:px-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
