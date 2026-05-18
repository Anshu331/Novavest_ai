"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Portfolio Manager",
    text: "NovaVest AI cut my research time in half. The signal engine is remarkably accurate.",
    rating: 5,
  },
  {
    name: "Marcus Webb",
    role: "Independent Investor",
    text: "Finally a platform that combines beautiful UX with serious analytics. Game changer.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Family Office Analyst",
    text: "Risk intelligence features gave us confidence during volatile markets. Highly recommend.",
    rating: 5,
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="h-full rounded-xl border border-[var(--nv-border)] bg-[var(--nv-surface)] p-5 sm:p-6">
      <div className="mb-3 flex gap-1">
        {Array.from({ length: t.rating }).map((_, j) => (
          <span key={j} className="text-yellow-400">
            ★
          </span>
        ))}
      </div>
      <p className="mb-6 text-sm leading-relaxed text-[var(--nv-text-secondary)] sm:text-base">
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4F8EF7]/20 text-sm font-semibold text-[#4F8EF7]">
          {initials(t.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium text-[var(--nv-text)]">{t.name}</p>
          <p className="truncate text-sm text-[var(--nv-text-muted)]">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 40 : -40,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -40 : 40,
  }),
};

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const count = testimonials.length;

  function goPrev() {
    setDirection(-1);
    setIndex((i) => (i - 1 + count) % count);
  }

  function goNext() {
    setDirection(1);
    setIndex((i) => (i + 1) % count);
  }

  const visible = [0, 1, 2].map(
    (offset) => testimonials[(index + offset) % count]
  );

  const arrowClass =
    "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--nv-border)] bg-[var(--nv-surface-strong)] text-[var(--nv-text-secondary)] transition-colors hover:border-[var(--nv-border)] hover:bg-[var(--nv-surface-hover)] hover:text-[var(--nv-text)] md:h-11 md:w-11 touch-manipulation";

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 bg-[var(--nv-bg)] px-4 py-16 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="mb-8 px-2 text-center text-2xl font-bold text-[var(--nv-text)] sm:mb-12 sm:text-3xl">
            Trusted by investors worldwide
          </h2>
        </FadeIn>

        {/* Mobile: single card + controls */}
        <div className="sm:hidden">
          <div className="mb-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className={arrowClass}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs text-[var(--nv-text-subtle)]">
              {index + 1} / {count}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className={arrowClass}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={testimonials[index].name}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <TestimonialCard t={testimonials[index]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop: 3 cards + side arrows */}
        <div className="relative hidden items-center gap-2 sm:flex md:gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonials"
            className={arrowClass}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="grid gap-6 md:grid-cols-3">
              <AnimatePresence mode="popLayout" custom={direction}>
                {visible.map((t, slot) => (
                  <motion.div
                    key={`${index}-${slot}-${t.name}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  >
                    <TestimonialCard t={t} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonials"
            className={arrowClass}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
