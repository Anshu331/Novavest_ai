import { Card } from "@/components/ui/card";
import { formatNumber } from "@/lib/format";

interface Asset {
  symbol: string;
  name: string;
  value: number;
  allocation: number;
  change: number;
}

export function HoldingsTable({ assets }: { assets: Asset[] }) {
  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-[var(--nv-text)]">Holdings</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--nv-border)] text-left text-[var(--nv-text-muted)]">
              <th className="pb-3 pr-4">Symbol</th>
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4 text-right">Value</th>
              <th className="pb-3 pr-4 text-right">Alloc.</th>
              <th className="pb-3 text-right">Change</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((a) => (
              <tr key={a.symbol} className="border-b border-[var(--nv-border-subtle)]">
                <td className="py-3 pr-4 font-medium text-[var(--nv-text)]">{a.symbol}</td>
                <td className="py-3 pr-4 text-[var(--nv-text-secondary)]">{a.name}</td>
                <td className="py-3 pr-4 text-right text-[var(--nv-text)]">
                  ${formatNumber(a.value)}
                </td>
                <td className="py-3 pr-4 text-right text-[var(--nv-text-secondary)]">
                  {a.allocation}%
                </td>
                <td
                  className={`py-3 text-right ${
                    a.change >= 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {a.change >= 0 ? "+" : ""}
                  {a.change}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
