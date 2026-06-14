import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingDown, TrendingUp, AlertTriangle, Calendar, Scale } from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard, InsightRow, StatChip } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import { CropMarketBar, type CropMarketSelection } from "@/components/crop-market-bar";
import { useForecast } from "@/lib/api/hooks";
import type { ForecastData } from "@/lib/api/client";
import { usePageShell } from "@/lib/use-page-shell";
import { GovContextStrip } from "@/components/gov/gov-context-strip";

export const Route = createFileRoute("/forecast")({
  head: () => ({ meta: [{ title: "Price Forecast · SmartAg" }] }),
  component: ForecastPage,
});

function fmt(n: number) {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

function buildOutlook(data: ForecastData) {
  const future = data.points.filter((p) => p.predicted != null && p.actual == null);
  const best = future.reduce(
    (top, p) => ((p.predicted ?? 0) > (top.predicted ?? 0) ? p : top),
    future[0] ?? { day: "Day +7", predicted: data.day7 },
  );
  const lows = future.map((p) => p.lower ?? p.predicted ?? 0);
  const highs = future.map((p) => p.upper ?? p.predicted ?? 0);
  const rangeLow = lows.length ? Math.min(...lows) : data.last_price;
  const rangeHigh = highs.length ? Math.max(...highs) : data.day7;
  const changeRs = data.day7 - data.last_price;
  const absChange = Math.abs(changeRs);

  let action: { tone: "green" | "amber" | "red"; title: string; detail: string };
  if (data.signal === "Bullish") {
    action = {
      tone: "green",
      title: "Hold if you can store",
      detail: `${data.commodity} at ${data.market} may rise to ${fmt(data.day7)} by day 7 (${data.trend_pct >= 0 ? "+" : ""}${data.trend_pct}%). Best predicted day is ${best.day} at ${fmt(best.predicted ?? data.day7)}.`,
    };
  } else if (data.signal === "Bearish") {
    action = {
      tone: "red",
      title: "Consider selling soon",
      detail: `Spot is ${fmt(data.last_price)} and the 7-day outlook is ${fmt(data.day7)} (${data.trend_pct}%). Selling now may avoid an estimated ${fmt(absChange)} per quintal drop.`,
    };
  } else {
    action = {
      tone: "amber",
      title: "Stable near-term outlook",
      detail: `Prices at ${data.market} are expected to stay close to ${fmt(data.last_price)} over the next week, with a narrow band of ${fmt(rangeLow)}–${fmt(rangeHigh)}.`,
    };
  }

  const insights = [
    `Today's modal price at ${data.market}, ${data.state}: ${fmt(data.last_price)}`,
    `Tomorrow: ${fmt(data.tomorrow)} · Day +3: ${fmt(data.day3)} · Day +7: ${fmt(data.day7)}`,
    `Peak in the next 7 days: ${best.day} at ${fmt(best.predicted ?? data.day7)}`,
    `Expected range (with confidence band): ${fmt(rangeLow)} – ${fmt(rangeHigh)}`,
    `Based on ${data.history_days.toLocaleString("en-IN")} days of APMC mandi records for this market`,
  ];

  return { best, rangeLow, rangeHigh, changeRs, action, insights };
}

function futureFrom(data: ForecastData) {
  return data.points.filter((p) => p.predicted != null && p.actual == null);
}

function ForecastPage() {
  const shell = usePageShell({
    title: "Price Forecast",
    subtitle: "Live APMC price forecasting from mandi history",
  });
  const [selection, setSelection] = useState<CropMarketSelection | null>(null);
  const { data, isLoading, isFetching, error } = useForecast(
    selection?.commodity ?? "",
    selection?.market ?? "",
    selection?.state ?? "",
  );

  if (!selection) {
    return (
      <AppShell title={shell.title} subtitle={shell.subtitle}>
        {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
        <CropMarketBar value={selection} onChange={setSelection} />
        <div className="h-80 animate-pulse rounded-lg bg-muted" />
      </AppShell>
    );
  }

  if (isLoading && !data) {
    return (
      <AppShell title={shell.title} subtitle="Running ML forecast on live mandi data…">
        {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
        <CropMarketBar value={selection} onChange={setSelection} />
        <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-[13px] text-muted-foreground">
          Training on {selection.commodity} at {selection.market}, {selection.state}. This may take 15–30 seconds.
        </div>
        <div className="mt-4 h-80 animate-pulse rounded-lg bg-muted" />
      </AppShell>
    );
  }

  if (error || !data) {
    return (
      <AppShell title={shell.title} subtitle="Could not load forecast">
        {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
        <CropMarketBar value={selection} onChange={setSelection} />
        <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <p className="text-[13px] text-muted-foreground">
            Backend unavailable or insufficient data for this mandi. Ensure the API is running and try another market.
          </p>
        </div>
      </AppShell>
    );
  }

  const trendUp = data.trend_pct >= 0;
  const outlook = buildOutlook(data);
  const actionStyles = {
    green: "border-[oklch(0.29_0.088_158)]/20 bg-[oklch(0.29_0.088_158)]/5 text-[oklch(0.29_0.088_158)]",
    amber: "border-[oklch(0.698_0.154_66)]/20 bg-[oklch(0.698_0.154_66)]/5 text-[oklch(0.55_0.15_66)]",
    red: "border-destructive/20 bg-destructive/5 text-destructive",
  }[outlook.action.tone];

  return (
    <AppShell
      title={shell.title}
      subtitle={
        shell.isGovPortal
          ? `${data.commodity} · ${data.market}, ${data.state} · regional price outlook`
          : `${data.commodity} · ${data.market}, ${data.state} · 7-day mandi price outlook`
      }
    >
      {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
      <CropMarketBar value={selection} onChange={setSelection} />

      {/* ── Summary strip ──────────────────────────────────── */}
      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 shadow-card">
        <StatChip label="Spot price" value={fmt(data.last_price)} />
        <StatChip
          label="7-day outlook"
          value={`${trendUp ? "+" : ""}${data.trend_pct}%`}
          delta={data.signal}
        />
        <StatChip label="Tomorrow" value={fmt(data.tomorrow)} />
        <StatChip label="Day +7" value={fmt(data.day7)} />
        <div className="ml-auto flex items-center gap-2">
          <Badge className="gradient-ai border-0 text-white h-5 text-[10px] font-bold">
            {data.accuracy}% hold-out accuracy
          </Badge>
          <Badge
            variant="outline"
            className={`h-5 text-[10px] font-bold ${
              data.signal === "Bullish"
                ? "border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]"
                : data.signal === "Bearish"
                ? "border-destructive/30 text-destructive"
                : ""
            }`}
          >
            {data.signal === "Bullish" ? (
              <TrendingUp className="mr-1 h-2.5 w-2.5" />
            ) : data.signal === "Bearish" ? (
              <TrendingDown className="mr-1 h-2.5 w-2.5" />
            ) : null}
            {data.signal}
          </Badge>
          {isFetching && (
            <span className="text-[10px] text-muted-foreground">Updating…</span>
          )}
        </div>
      </div>

      {/* ── Legend ─────────────────────────────────────────── */}
      <div className="mb-4 flex flex-wrap items-center gap-4 text-[12px] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[oklch(0.15_0.015_248)]" />
          Historical actual
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-[oklch(0.29_0.088_158)]" />
          AI predicted
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-6 rounded-sm bg-[oklch(0.505_0.205_258)]/20" />
          ±3% confidence band
        </span>
      </div>

      {/* ── Main forecast chart ─────────────────────────────── */}
      <SectionCard
        title="7-Day Price Prediction"
        description={`${data.history_days} daily records · ${data.market}, ${data.state}`}
        accent="green"
      >
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data.points} margin={{ left: -10, right: 12, top: 12, bottom: 0 }}>
              <defs>
                <linearGradient id="bandFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.505 0.205 258)" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="oklch(0.505 0.205 258)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.90 0.007 248)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fontFamily: "Manrope" }} stroke="oklch(0.72 0.007 248)" />
              <YAxis
                tick={{ fontSize: 10, fontFamily: "Manrope" }}
                stroke="oklch(0.72 0.007 248)"
                domain={["dataMin - 100", "dataMax + 100"]}
                tickFormatter={(v) => `₹${v}`}
              />
              <Tooltip
                contentStyle={{ borderRadius: 6, border: "1px solid oklch(0.90 0.007 248)", fontSize: 12, fontFamily: "Manrope" }}
                formatter={(v, name) => [
                  typeof v === "number" ? fmt(v) : v,
                  name === "actual" ? "Actual" : name === "predicted" ? "Predicted" : String(name),
                ]}
              />
              <ReferenceLine
                x={data.points.find((p) => p.day === "Today")?.day ?? data.points.find((p) => p.actual != null && p.predicted != null && !p.lower)?.day}
                stroke="oklch(0.29 0.088 158)"
                strokeDasharray="5 4"
                strokeWidth={1.5}
                label={{ value: "Today", fontSize: 10, fill: "oklch(0.29 0.088 158)" }}
              />
              <Area type="monotone" dataKey="upper" stroke="none" fill="url(#bandFill)" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="oklch(1 0 0)" />
              <Line type="monotone" dataKey="actual" stroke="oklch(0.15 0.015 248)" strokeWidth={2.5} dot={false} connectNulls={false} />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="oklch(0.29 0.088 158)"
                strokeWidth={2.5}
                strokeDasharray="6 4"
                dot={{ r: 3, fill: "oklch(0.29 0.088 158)", strokeWidth: 0 }}
                connectNulls
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <StatChip label="Spot" value={fmt(data.last_price)} />
          <StatChip label="Tomorrow" value={fmt(data.tomorrow)} />
          <StatChip label="Day +3" value={fmt(data.day3)} />
          <StatChip label="Day +7" value={fmt(data.day7)} delta={`${trendUp ? "+" : ""}${data.trend_pct}%`} />
        </div>
      </SectionCard>

      <div className="mt-4">
        <SectionCard
          title="Price Insights"
          description={`What the next 7 days look like for ${data.commodity} at ${data.market}`}
          accent="blue"
        >
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <StatChip label="Best day to sell" value={outlook.best.day} delta={fmt(outlook.best.predicted ?? data.day7)} />
            <StatChip
              label="7-day change"
              value={`${trendUp ? "+" : ""}${data.trend_pct}%`}
              delta={fmt(Math.abs(outlook.changeRs))}
            />
            <StatChip label="Forecast low" value={fmt(outlook.rangeLow)} />
            <StatChip label="Forecast high" value={fmt(outlook.rangeHigh)} />
          </div>

          <ul className="mt-4 space-y-2">
            {outlook.insights.map((line, i) => (
              <InsightRow key={i} text={line} />
            ))}
          </ul>

          <div className={`mt-4 rounded-md border px-4 py-3 ${actionStyles}`}>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em]">
              {data.signal === "Bullish" ? (
                <TrendingUp className="h-3 w-3" />
              ) : data.signal === "Bearish" ? (
                <TrendingDown className="h-3 w-3" />
              ) : (
                <Scale className="h-3 w-3" />
              )}
              AI recommendation · {data.signal}
            </div>
            <div className="mt-2 text-[13px] font-semibold">{outlook.action.title}</div>
            <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{outlook.action.detail}</p>
          </div>

          <div className="mt-3 grid gap-2 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
            {futureFrom(data).map((p) => (
              <div
                key={p.day}
                className="flex items-center justify-between rounded-md border border-border bg-muted/20 px-3 py-2 text-[12px]"
              >
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {p.day}
                </span>
                <span className="font-semibold tabnum">{fmt(p.predicted ?? 0)}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
