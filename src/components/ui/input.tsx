import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    className={cn(
      "flex h-10 w-full rounded-lg border border-[var(--nv-border)] bg-[var(--nv-input-bg)] px-3 py-2 text-sm text-[var(--nv-text)] placeholder:text-[var(--nv-text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8EF7]",
      className
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";
