"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const options = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const;

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="grid grid-cols-3 gap-2">
        {options.map((o) => (
          <div
            key={o.value}
            className="h-10 rounded-lg border border-[var(--nv-border)] bg-[var(--nv-surface)]"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setTheme(o.value)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
            theme === o.value
              ? "border-[#4F8EF7] bg-[#4F8EF7]/15 text-[#4F8EF7]"
              : "border-[var(--nv-border)] bg-[var(--nv-surface)] text-[var(--nv-text-muted)] hover:bg-[var(--nv-surface-hover)] hover:text-[var(--nv-text)]"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
