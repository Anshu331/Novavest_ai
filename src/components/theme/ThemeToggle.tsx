"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
  showLabel?: boolean;
};

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme !== "light";

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--nv-border)] bg-[var(--nv-surface)]",
          className
        )}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--nv-border)] bg-[var(--nv-surface)] text-[var(--nv-text-secondary)] transition-colors hover:bg-[var(--nv-surface-hover)] hover:text-[var(--nv-text)]",
        showLabel ? "w-full px-4 py-3" : "h-10 w-10",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 shrink-0" aria-hidden />
      ) : (
        <Moon className="h-4 w-4 shrink-0" aria-hidden />
      )}
      {showLabel && (
        <span className="text-sm">{isDark ? "Light mode" : "Dark mode"}</span>
      )}
    </button>
  );
}
