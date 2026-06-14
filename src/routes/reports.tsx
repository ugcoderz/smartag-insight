import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Area, AreaChart, CartesianGrid, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  Download, FileText, Database, TrendingUp, ShieldAlert, Sprout,
} from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard, StatChip, RiskBadge } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  useReports, useCommodities, useDashboard, useRisk, useDataQuality, useHealth,
} from "@/lib/api/hooks";
import { api } from "@/lib/api/client";
import { usePageShell } from "@/lib/use-page-shell";
import { GovContextStrip } from "@/components/gov/gov-context-strip";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports · SmartAg" }] }),
  component: ReportsPage,
});

function fmt(n: number) {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

function ReportsPage() {
  const shell = usePageShell({
    title: "Reports",
    subtitle: "Audit-ready exports, dataset analytics, and live intelligence summaries from APMC records.",
  });
  const { data: reports, isLoading: reportsLoading } = useReports();
  const { data: commodities } = useCommodities();
  const { data: health } = useHealth();
  const { data: quality, isLoading: qualityLoading } = useDataQuality();
  const [commodity, setCommodity] = useState("Wheat");
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (commodities?.length) {
      setCommodity((prev) =>
        commodities.some((c) => c.name === prev) ? prev : commodities[0].name,
      );
    }
  }, [commodities]);

  const meta = commodities?.find((c) => c.name === commodity);
  const { data: dashboard, isLoading: dashLoading } = useDashboard(commodity);
  const { data: riskData, isLoading: riskLoading } = useRisk(
    commodity,
    meta?.best_market,
    meta?.best_state,
  );

  const loading = reportsLoading || qualityLoading;

  const downloadPdf = async (reportType: string, label: string) => {
    setDownloading(label);
    setDownloadError(null);
    try {
      const blob = await api.downloadReportPdf(commodity, reportType);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `smartag-${commodity.replace(/\s+/g, "-").toLowerCase()}-${reportType}-report.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setDownloadError("PDF export failed. Ensure the backend is running and try again.");
    } finally {
      setDownloading(null);
    }
  };

  return (
    <AppShell
      title={shell.title}
      subtitle={shell.subtitle}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={`h-6 text-[10px] font-bold ${
              health?.status === "ok"
                ? "border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]"
                : "border-destructive/30 text-destructive"
            }`}
          >
            {health?.status === "ok" ? "API online" : "API offline"}
          </Badge>
          <Button
            size="sm"
            className="h-8 gap-1.5 gradient-ai text-white text-xs shadow-glow-green"
            disabled={!!downloading || health?.status !== "ok"}
            onClick={() => downloadPdf("full", "full")}
          >
            <Download className="h-3 w-3" />
            {downloading === "full" ? "Generating…" : "Download full PDF"}
          </Button>
        </div>
      }
    >
      {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
      {/* ── Summary strip ───────────────────────────────────── */}
      {downloadError && (
        <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-[13px] text-muted-foreground">
          {downloadError}
        </div>
      )}
      <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatChip
          label="Data quality"
          value={quality ? `${quality.overall_score}%` : "—"}
          delta={quality?.validation ?? "Loading…"}
        />
        <StatChip
          label="Price records"
          value={quality?.records.prices?.toLocaleString("en-IN") ?? "—"}
          delta="APMC modal prices"
        />
        <StatChip
          label="Commodities"
          value={commodities?.length.toString() ?? "—"}
          delta="In dataset"
        />
        <StatChip
          label="Last updated"
          value={
            quality?.last_updated
              ? new Date(quality.last_updated).toLocaleDateString("en-IN", { month: "short", day: "numeric" })
              : "—"
          }
          delta={quality?.ingestion ?? ""}
        />
      </div>

      {/* ── Crop context ────────────────────────────────────── */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Select value={commodity} onValueChange={setCommodity}>
          <SelectTrigger className="h-9 w-[220px] text-[13px] font-semibold">
            <div className="flex items-center gap-2">
              <Sprout className="h-3.5 w-3.5 text-[oklch(0.29_0.088_158)]" />
              <SelectValue />
            </div>
          </SelectTrigger>
          <SelectContent className="max-h-64">
            {(commodities ?? []).map((c) => (
              <SelectItem key={c.name} value={c.name}>
                {c.name}
                <span className="ml-2 text-[11px] text-muted-foreground">
                  {c.market_count} mandis
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {meta && (
          <span className="text-[12px] text-muted-foreground">
            Best mandi: <strong className="text-foreground">{meta.best_market}</strong>, {meta.best_state}
            · avg {fmt(meta.avg_price)}/q
          </span>
        )}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        {/* ── Report list ───────────────────────────────────── */}
        <SectionCard
          title="Available reports"
          description={
            loading
              ? "Loading report catalogue…"
              : `${reports?.length ?? 0} documents · generated from live datasets`
          }
          accent="blue"
        >
          {loading ? (
            <div className="h-48 animate-pulse rounded-lg bg-muted" />
          ) : !reports?.length ? (
            <p className="text-[13px] text-muted-foreground">No reports available — start the backend to load datasets.</p>
          ) : (
            <div className="-mx-5 -mb-5 overflow-x-auto">
              <table className="w-full min-w-[480px] text-[13px]">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                    <th className="px-5 py-2.5">Report</th>
                    <th className="px-3 py-2.5">Type</th>
                    <th className="px-3 py-2.5">Generated</th>
                    <th className="px-3 py-2.5 text-right">Size</th>
                    <th className="px-3 py-2.5 text-right">Export</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r) => (
                    <tr key={r.name} className="border-b border-border/50 transition-colors hover:bg-muted/20">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[oklch(0.29_0.088_158)]/10 text-[oklch(0.29_0.088_158)]">
                            <FileText className="h-4 w-4" />
                          </div>
                          <span className="font-semibold">{r.name}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <Badge variant="outline" className="text-[10px] font-bold h-5">{r.type}</Badge>
                      </td>
                      <td className="px-3 py-3.5 text-[12px] text-muted-foreground">{r.date}</td>
                      <td className="px-3 py-3.5 text-right font-mono text-[12px] tabnum text-muted-foreground">{r.size}</td>
                      <td className="px-3 py-3.5 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 gap-1.5 text-[11px]"
                          disabled={!!downloading || health?.status !== "ok"}
                          onClick={() => downloadPdf(r.report_type, r.name)}
                        >
                          <Download className="h-3 w-3" />
                          {downloading === r.name ? "…" : "PDF"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>

        {/* ── Dataset health ──────────────────────────────────── */}
        <SectionCard title="Dataset health" description="Live ingestion & engine status" accent="green">
          {qualityLoading || !quality ? (
            <div className="h-48 animate-pulse rounded-lg bg-muted" />
          ) : (
            <div className="space-y-3">
              {[
                { icon: Database, label: "Ingestion", value: quality.ingestion },
                { icon: ShieldAlert, label: "Validation", value: quality.validation },
                { icon: TrendingUp, label: "Forecast engine", value: quality.forecast_engine },
                { icon: Sprout, label: "Decision engine", value: quality.decision_engine },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between rounded-md border border-border bg-muted/30 px-3 py-2.5">
                  <span className="flex items-center gap-2 text-[12px] text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </span>
                  <Badge variant="outline" className="h-5 text-[10px] font-bold">{value}</Badge>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
                {[
                  { k: "Prices", v: quality.records.prices },
                  { k: "Production", v: quality.records.production },
                  { k: "Weather", v: quality.records.weather },
                ].map(({ k, v }) => (
                  <div key={k} className="rounded-md border border-border px-2 py-2 text-center">
                    <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{k}</div>
                    <div className="mt-0.5 text-[12px] font-bold tabnum">{v?.toLocaleString("en-IN") ?? "—"}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </SectionCard>
      </div>

      {/* ── Analytics charts ────────────────────────────────── */}
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <SectionCard
          title={`Price forecast · ${commodity}`}
          description={meta ? `${meta.best_market}, ${meta.best_state}` : "Top mandi outlook"}
          accent="green"
        >
          <div className="h-56">
            {dashLoading ? (
              <div className="h-full animate-pulse rounded-lg bg-muted" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={dashboard?.forecast?.filter((p) => p.predicted != null || p.actual != null) ?? []}
                  margin={{ left: -10, right: 4, top: 4, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="repFg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.31 0.095 160)" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="oklch(0.31 0.095 160)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="oklch(0.90 0.007 248)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="oklch(0.72 0.007 248)" />
                  <YAxis tick={{ fontSize: 10 }} stroke="oklch(0.72 0.007 248)" tickFormatter={(v) => `₹${v}`} />
                  <Tooltip
                    contentStyle={{ borderRadius: 6, fontSize: 12 }}
                    formatter={(v) => [`₹${v}`, "Price"]}
                  />
                  <Area type="monotone" dataKey="actual" stroke="oklch(0.15 0.015 248)" fill="url(#repFg)" strokeWidth={2} />
                  <Area type="monotone" dataKey="predicted" stroke="oklch(0.29 0.088 158)" fill="none" strokeDasharray="4 4" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </SectionCard>

        <SectionCard
          title={`Risk timeline · ${commodity}`}
          description="7-day composite indices from live mandi + weather feeds"
          accent="red"
        >
          <div className="h-56">
            {riskLoading ? (
              <div className="h-full animate-pulse rounded-lg bg-muted" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={riskData?.timeline ?? []} margin={{ left: -10, right: 4, top: 4, bottom: 0 }}>
                  <CartesianGrid stroke="oklch(0.90 0.007 248)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="oklch(0.72 0.007 248)" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} stroke="oklch(0.72 0.007 248)" />
                  <Tooltip contentStyle={{ borderRadius: 6, fontSize: 12 }} />
                  <Line dataKey="price" name="Volatility" stroke="oklch(0.505 0.205 258)" strokeWidth={2} dot={false} />
                  <Line dataKey="weather" name="Weather" stroke="oklch(0.29 0.088 158)" strokeWidth={2} dot={false} />
                  <Line dataKey="transport" name="Transport" stroke="oklch(0.698 0.154 66)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </SectionCard>
      </div>

      {/* ── Commodity coverage table ──────────────────────────── */}
      <SectionCard
        title="Commodity coverage"
        description="APMC records available for export and analysis"
        accent="amber"
        className="mt-4"
      >
        <div className="-mx-5 -mb-5 overflow-x-auto">
          <table className="w-full min-w-[600px] text-[13px]">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                <th className="px-5 py-2.5">Crop</th>
                <th className="px-3 py-2.5 text-right">Records</th>
                <th className="px-3 py-2.5 text-right">Mandis</th>
                <th className="px-3 py-2.5 text-right">Avg price</th>
                <th className="px-3 py-2.5">Best mandi</th>
              </tr>
            </thead>
            <tbody>
              {(commodities ?? []).slice(0, 12).map((c) => (
                <tr
                  key={c.name}
                  className={`border-b border-border/50 cursor-pointer transition-colors hover:bg-muted/20 ${
                    c.name === commodity ? "bg-[oklch(0.29_0.088_158)]/5" : ""
                  }`}
                  onClick={() => setCommodity(c.name)}
                >
                  <td className="px-5 py-3 font-semibold">{c.name}</td>
                  <td className="px-3 py-3 text-right font-mono text-[12px] tabnum text-muted-foreground">
                    {c.record_count.toLocaleString("en-IN")}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-[12px] tabnum">{c.market_count}</td>
                  <td className="px-3 py-3 text-right font-mono font-bold tabnum">{fmt(c.avg_price)}</td>
                  <td className="px-3 py-3 text-[12px] text-muted-foreground">
                    {c.best_market}, {c.best_state}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* ── Current crop snapshot ───────────────────────────── */}
      {dashboard && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatChip label="Spot price" value={fmt(dashboard.kpis.expected_price)} delta={dashboard.kpis.recommended_market} />
          <StatChip label="Expected profit" value={fmt(dashboard.kpis.expected_profit)} delta="Per batch estimate" />
          <StatChip label="AI confidence" value={`${dashboard.kpis.confidence}%`} delta="Hold-out accuracy" />
          <div className="rounded-lg border border-border bg-card px-4 py-3 shadow-card">
            <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Risk level</div>
            <div className="mt-1.5">
              <RiskBadge level={dashboard.kpis.risk} />
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
