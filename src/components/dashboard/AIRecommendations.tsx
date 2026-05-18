"use client";

import { useEffect, useState } from "react";
import { Loader2, RefreshCw, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SIGNALS_CACHE_KEY = "novavest_ai_signals";

interface Recommendation {
  signal: string;
  asset: string;
  confidence: number;
  reasoning: string;
}

function signalStyles(signal: string) {
  if (signal === "BUY") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
  }
  if (signal === "SELL") {
    return "border-red-500/30 bg-red-500/10 text-red-400";
  }
  return "border-amber-500/30 bg-amber-500/10 text-amber-400";
}

export function AIRecommendations({
  initialCount,
  assets,
  onSignalsRefreshed,
}: {
  initialCount: number;
  assets: unknown[];
  onSignalsRefreshed?: (signals: Recommendation[]) => void;
}) {
  const [count, setCount] = useState(initialCount);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCount(initialCount);
  }, [initialCount]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SIGNALS_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { recommendations?: Recommendation[] };
      if (parsed.recommendations?.length) {
        setRecommendations(parsed.recommendations);
        setCount(parsed.recommendations.length);
      }
    } catch {
      /* ignore invalid cache */
    }
  }, []);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolio: assets }),
      });
      const data = await res.json();
      if (data.recommendations) {
        setRecommendations(data.recommendations);
        setCount(data.recommendations.length);
        sessionStorage.setItem(
          SIGNALS_CACHE_KEY,
          JSON.stringify({ recommendations: data.recommendations })
        );
        onSignalsRefreshed?.(data.recommendations);
      }
    } finally {
      setLoading(false);
    }
  }

  const buyCount = recommendations.filter((r) => r.signal === "BUY").length;
  const activeBuyLabel =
    recommendations.length > 0 ? `${buyCount} BUY` : `${count || 0} signals`;

  return (
    <Card className="relative flex h-full flex-col overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8EF7]/50 to-transparent"
        aria-hidden
      />

      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4F8EF7]/20 bg-[#4F8EF7]/10 text-lg"
          aria-hidden
        >
          🤖
        </span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={refresh}
          disabled={loading}
          className={cn(
            "h-9 shrink-0 gap-2 border-[#4F8EF7]/25 bg-[#4F8EF7]/5 px-3 text-xs font-medium sm:text-sm",
            "hover:border-[#4F8EF7]/40 hover:bg-[#4F8EF7]/10",
            "disabled:opacity-70"
          )}
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#4F8EF7]" aria-hidden />
          ) : (
            <RefreshCw className="h-3.5 w-3.5 text-[#4F8EF7]" aria-hidden />
          )}
          <span className="text-[var(--nv-text)]">
            {loading ? "Refreshing…" : "Refresh AI signals"}
          </span>
        </Button>
      </div>

      <p className="mt-4 text-sm text-[var(--nv-text-muted)]">AI Signals</p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-[var(--nv-text)]">
        {count}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-emerald-400">
        <Sparkles className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden />
        {activeBuyLabel} active
      </p>

      {recommendations.length > 0 && (
        <ul className="mt-4 flex-1 space-y-2.5 border-t border-[var(--nv-border)] pt-4">
          {recommendations.map((r) => (
            <li
              key={`${r.asset}-${r.signal}`}
              className="rounded-lg border border-[var(--nv-border-subtle)] bg-[var(--nv-surface-strong)] p-3 transition-colors hover:border-[var(--nv-border)]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "inline-flex rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase",
                    signalStyles(r.signal)
                  )}
                >
                  {r.signal}
                </span>
                <span className="font-semibold text-[var(--nv-text)]">
                  {r.asset}
                </span>
                <span className="text-xs text-[var(--nv-text-subtle)]">
                  {r.confidence}% confidence
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--nv-text-muted)] sm:text-sm">
                {r.reasoning}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
