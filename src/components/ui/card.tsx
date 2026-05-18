import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--nv-border-faint)] bg-[var(--nv-surface)] p-4 backdrop-blur-[16px] sm:p-6",
        className
      )}
    >
      {children}
    </div>
  );
}
