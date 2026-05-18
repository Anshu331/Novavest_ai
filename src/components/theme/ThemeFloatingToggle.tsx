"use client";

import { ThemeToggle } from "./ThemeToggle";

export function ThemeFloatingToggle() {
  return (
    <div className="fixed top-4 right-4 z-50 sm:top-6 sm:right-6">
      <ThemeToggle />
    </div>
  );
}
