import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Cloud, Truck, TrendingDown, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard, RiskBadge, InsightRow } from "@/components/primitives";
import { CropMarketBar, type CropMarketSelection } from "@/components/crop-market-bar";
import { useRisk } from "@/lib/api/hooks";
import { usePageShell } from "@/lib/use-page-shell";
import { GovContextStrip } from "@/components/gov/gov-context-strip";

export const Route = createFileRoute("/risk")({
  head: () => ({ meta: [{ title: "Risk Center · SmartAg" }] }),
  component: RiskPage,
});

const ICONS = {
  "Price Volatility": TrendingDown,
  "Arrival Shock": AlertTriangle,
  "Weather Risk": Cloud,
  "Transport Risk": Truck,
};

function RiskPage() {
  const shell = usePageShell({
    title: "Risk Center",
    subtitle: "Live volatility, weather, and logistics risk from APMC data",
  });
  const [selection, setSelection] = useState<CropMarketSelection | null>(null);
  const { data, isLoading, isFetching, error } = useRisk(
    selection?.commodity ?? "",
    selection?.market,
    selection?.state,
  );

  if (!selection) {
    return (
      <AppShell title={shell.title} subtitle={shell.subtitle}>
        {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
        <CropMarketBar value={selection} onChange={setSelection} />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      </AppShell>
    );
  }

  if (isLoading && !data) {
    return (
      <AppShell title={shell.title} subtitle="Computing risk indices…">
        {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
        <CropMarketBar value={selection} onChange={setSelection} />
        <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-[13px] text-muted-foreground">
          Analysing {selection.commodity} at {selection.market}, {selection.state}. This may take 15–30 seconds.
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-lg bg-muted" />
          ))}
        </div>
      </AppShell>
    );
  }

  if (error || !data) {
    return (
      <AppShell title={shell.title} subtitle="Could not load risk profile">
        {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
        <CropMarketBar value={selection} onChange={setSelection} />
        <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <p className="text-[13px] text-muted-foreground">
            Backend unavailable or no data for this mandi. Ensure the API is running and try another crop or market.
          </p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={shell.title}
      subtitle={
        shell.isGovPortal
          ? `${data.commodity} · ${data.market}, ${data.state} · early warning indices`
          : `${data.commodity} · ${data.market}, ${data.state} · live APMC + weather indices`
      }
    >
      {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
      <CropMarketBar value={selection} onChange={setSelection} />

      {isFetching && (
        <div className="mb-4 text-[11px] text-muted-foreground">Refreshing risk indices…</div>
      )}

      {/* ── Alert banner for high risk ──────────────────────── */}
      {data.metrics.some((r) => r.level === "High") && (
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <div>
            <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-destructive">Critical alert</div>
            <p className="mt-0.5 text-[13px] text-muted-foreground">{data.action.immediate}</p>
          </div>
        </div>
      )}

      {/* ── Risk cards ──────────────────────────────────────── */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((r) => {
          const Icon = ICONS[r.name as keyof typeof ICONS] ?? AlertTriangle;
          const levelColor =
            r.level === "Low"
              ? { bar: "bg-[oklch(0.518_0.174_158)]", icon: "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.29_0.088_158)]" }
              : r.level === "Medium"
              ? { bar: "bg-[oklch(0.698_0.154_66)]", icon: "bg-[oklch(0.698_0.154_66)]/10 text-[oklch(0.55_0.14_66)]" }
              : { bar: "bg-destructive", icon: "bg-destructive/10 text-destructive" };

          return (
            <div
              key={r.name}
              className="relative overflow-hidden rounded-lg border border-border bg-card shadow-card"
            >
              <div className={`absolute inset-x-0 top-0 h-0.5 ${levelColor.bar}`} />
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className={`grid h-8 w-8 place-items-center rounded-md ${levelColor.icon}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <RiskBadge level={r.level as "Low" | "Medium" | "High"} />
                </div>
                <div className="mt-3 text-[12px] text-muted-foreground">{r.name}</div>
                <div className="mt-1 font-display text-3xl font-bold tabnum">
                  {r.value}
                  <span className="text-base font-normal text-muted-foreground">/100</span>
                </div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">
                  7d change:{" "}
                  <span className={`font-semibold ${r.delta.startsWith("+") ? "text-destructive" : "text-[oklch(0.518_0.174_158)]"}`}>
                    {r.delta}
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${levelColor.bar}`}
                    style={{ width: `${r.value}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {data.metrics.length === 0 && (
        <div className="mt-4 rounded-lg border border-border bg-muted/30 px-4 py-8 text-center text-[13px] text-muted-foreground">
          No risk metrics available for this selection.
        </div>
      )}

      {/* ── Timeline + explanation ───────────────────────────── */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <SectionCard
          title="Risk Timeline"
          description="Last 7 price-report days — composite risk indices"
          accent="red"
          className="xl:col-span-2"
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.timeline} margin={{ left: -10, right: 12, top: 4, bottom: 0 }}>
                <CartesianGrid stroke="oklch(0.90 0.007 248)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fontFamily: "Manrope" }} stroke="oklch(0.72 0.007 248)" />
                <YAxis tick={{ fontSize: 10, fontFamily: "Manrope" }} stroke="oklch(0.72 0.007 248)" domain={[0, 100]} />
                <Tooltip contentStyle={{ borderRadius: 6, border: "1px solid oklch(0.90 0.007 248)", fontSize: 12 }} />
                <Line dataKey="price" name="Price volatility" stroke="oklch(0.505 0.205 258)" strokeWidth={2} dot={false} />
                <Line dataKey="arrival" name="Arrival shock" stroke="oklch(0.522 0.222 27)" strokeWidth={2} dot={false} />
                <Line dataKey="weather" name="Weather risk" stroke="oklch(0.29 0.088 158)" strokeWidth={2} dot={false} />
                <Line dataKey="transport" name="Transport risk" stroke="oklch(0.698 0.154 66)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 flex flex-wrap gap-4 text-[11px]">
            {[
              { label: "Price volatility", color: "oklch(0.505 0.205 258)" },
              { label: "Arrival shock", color: "oklch(0.522 0.222 27)" },
              { label: "Weather risk", color: "oklch(0.29 0.088 158)" },
              { label: "Transport risk", color: "oklch(0.698 0.154 66)" },
            ].map((l) => (
              <span key={l.label} className="flex items-center gap-1.5 text-muted-foreground">
                <span className="h-2 w-4 rounded-sm" style={{ backgroundColor: l.color }} />
                {l.label}
              </span>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title="AI Risk Explanation" description="Derived from live mandi + weather feeds" accent="amber">
            <ul className="space-y-1.5">
              {data.explanation.map((exp, i) => (
                <InsightRow key={i} text={exp} variant={i === 0 ? "amber" : "default"} />
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Recommended Action" accent="red">
            <div className="space-y-3">
              <div className="rounded-md border border-destructive/20 bg-destructive/5 p-3">
                <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-destructive">Immediate action</div>
                <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed">
                  {data.action.immediate}
                </p>
              </div>
              <div className="rounded-md border border-[oklch(0.698_0.154_66)]/25 bg-[oklch(0.698_0.154_66)]/5 p-3">
                <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[oklch(0.55_0.14_66)]">Monitor</div>
                <p className="mt-1.5 text-[13px] text-muted-foreground leading-relaxed">
                  {data.action.monitor}
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
