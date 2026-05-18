import { Card } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  change,
  icon,
}: {
  label: string;
  value: string;
  change: string;
  icon: string;
}) {
  const isPositive = change.startsWith("+") || change.includes("BUY");
  return (
    <Card>
      <div className="flex items-start justify-between">
        <span className="text-2xl">{icon}</span>
        <span
          className={`text-xs font-medium ${
            isPositive ? "text-emerald-400" : "text-red-400"
          }`}
        >
          {change}
        </span>
      </div>
      <p className="mt-4 text-sm text-[var(--nv-text-muted)]">{label}</p>
      <p className="mt-1 text-xl font-bold text-[var(--nv-text)] sm:text-2xl">{value}</p>
    </Card>
  );
}
