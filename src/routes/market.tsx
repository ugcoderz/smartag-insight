import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, ArrowUpDown, Sprout, ChevronLeft, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/shell";
import { RiskBadge, SectionCard } from "@/components/primitives";
import { MarketMap, marketKey } from "@/components/market-map";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useCommodities, useMarkets } from "@/lib/api/hooks";
import { usePageShell } from "@/lib/use-page-shell";
import { GovContextStrip } from "@/components/gov/gov-context-strip";

/** Map canvas height; table body = map + legend row */
const MAP_H = 420;
const LEGEND_H = 40;
const PANEL_BODY_H = MAP_H + LEGEND_H;

export const Route = createFileRoute("/market")({
  head: () => ({ meta: [{ title: "Market Intelligence · SmartAg" }] }),
  component: MarketPage,
});

type SortKey = "price" | "forecast" | "distance";

function MarketPage() {
  const shell = usePageShell({
    title: "Market Intelligence",
    subtitle: "Compare mandis across price signals, demand indices, and transport risk.",
  });
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey>("price");
  const [stateFilter, setStateFilter] = useState("all");
  const { data: commodities, isLoading: loadingCommodities } = useCommodities();
  const [commodity, setCommodity] = useState<string | null>(null);

  useEffect(() => {
    if (commodities?.length && !commodity) {
      setCommodity(commodities[0].name);
    }
  }, [commodities, commodity]);

  const cropList = commodities ?? [];
  const activeCommodity = commodity ?? cropList[0]?.name ?? "Wheat";
  const activeMeta = cropList.find((c) => c.name === activeCommodity);
  const cropIndex = cropList.findIndex((c) => c.name === activeCommodity);

  const apiState = stateFilter === "all" ? undefined : stateFilter;
  const { data: apiMarkets, isLoading } = useMarkets(activeCommodity, apiState, q);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const stateOptions = useMemo(() => {
    const fromCommodity = activeMeta?.states ?? [];
    const fromMarkets = [...new Set((apiMarkets ?? []).map((m) => m.state))].sort();
    return [...new Set([...fromCommodity, ...fromMarkets])].sort();
  }, [apiMarkets, activeMeta]);

  const markets = apiMarkets ?? [];

  useEffect(() => {
    setSelectedKey(null);
  }, [activeCommodity, stateFilter, q]);

  const filtered = [...markets].sort((a, b) => {
    if (sort === "price") return b.price - a.price;
    if (sort === "forecast") return b.forecast - a.forecast;
    if (sort === "distance") return a.distance - b.distance;
    return 0;
  });

  const bestPrice = markets.length ? Math.max(...markets.map((m) => m.price)) : 0;

  const switchCrop = (name: string) => {
    setCommodity(name);
    setStateFilter("all");
  };

  return (
    <AppShell title={shell.title} subtitle={shell.subtitle}>
      {shell.isGovPortal && <GovContextStrip badge={shell.govBadge} />}
      {/* ── Compact crop switcher + stats ──────────────────────── */}
      <div className="mb-4 rounded-lg border border-border bg-card px-4 py-3 shadow-card">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-8 w-8 shrink-0"
              disabled={cropIndex <= 0}
              onClick={() => switchCrop(cropList[cropIndex - 1].name)}
              aria-label="Previous crop"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Select value={activeCommodity} onValueChange={switchCrop}>
              <SelectTrigger className="h-9 w-[min(100vw-12rem,220px)] text-[13px] font-semibold">
                <div className="flex items-center gap-2 truncate">
                  <Sprout className="h-3.5 w-3.5 shrink-0 text-[oklch(0.29_0.088_158)]" />
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent className="max-h-72">
                {cropList.map((c) => (
                  <SelectItem key={c.name} value={c.name}>
                    <span className="font-medium">{c.name}</span>
                    <span className="ml-2 text-[11px] text-muted-foreground">
                      ₹{c.avg_price.toLocaleString("en-IN")}/q avg
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-8 w-8 shrink-0"
              disabled={cropIndex < 0 || cropIndex >= cropList.length - 1}
              onClick={() => switchCrop(cropList[cropIndex + 1].name)}
              aria-label="Next crop"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {activeMeta && (
            <div className="hidden sm:flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] border-l border-border pl-3">
              <span>
                <span className="text-muted-foreground">Avg </span>
                <span className="font-semibold tabnum">₹{activeMeta.avg_price.toLocaleString("en-IN")}/q</span>
              </span>
              <span>
                <span className="text-muted-foreground">Best </span>
                <span className="font-semibold tabnum text-[oklch(0.518_0.174_158)]">
                  ₹{activeMeta.best_price.toLocaleString("en-IN")}/q
                </span>
              </span>
              <span>
                <span className="text-muted-foreground">Top mandi </span>
                <span className="font-medium">{activeMeta.best_market}</span>
              </span>
            </div>
          )}

          <span className="ml-auto text-[11px] text-muted-foreground">
            {loadingCommodities ? "Loading crops…" : `${cropList.length} crops · ${cropIndex + 1}/${cropList.length}`}
          </span>
        </div>
      </div>

      {/* ── Summary chips ─────────────────────────────────────── */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Markets tracked", value: markets.length.toString() },
          { label: "Best price today", value: bestPrice ? `₹${bestPrice.toLocaleString("en-IN")}` : "—" },
          { label: "High-risk markets", value: markets.filter((m) => m.risk === "High").length.toString() },
          {
            label: "Recommended",
            value: markets.filter((m) => m.recommendation === "BEST" || m.recommendation === "GOOD").length.toString(),
          },
        ].map((c) => (
          <div key={c.label} className="rounded-lg border border-border bg-card px-4 py-3 shadow-card">
            <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">{c.label}</div>
            <div className="mt-1.5 font-display text-xl font-bold tabnum">{c.value}</div>
          </div>
        ))}
      </div>

      {/* ── Filter bar ────────────────────────────────────────── */}
      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 shadow-card">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${activeCommodity} markets…`}
            className="h-8 border-transparent bg-muted/40 pl-8 text-[13px]"
          />
        </div>
        <Select value={stateFilter} onValueChange={setStateFilter}>
          <SelectTrigger className="h-8 w-40 text-[13px] bg-muted/40 border-transparent">
            <SelectValue placeholder="All states" />
          </SelectTrigger>
          <SelectContent className="max-h-64">
            <SelectItem value="all">All states</SelectItem>
            {stateOptions.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="h-5 w-px bg-border" />
        <span className="text-[11px] font-medium text-muted-foreground">Sort:</span>
        {(["price", "forecast", "distance"] as SortKey[]).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSort(s)}
            className={`inline-flex h-7 items-center gap-1 rounded px-2.5 text-[11px] font-semibold capitalize transition-colors ${
              sort === s ? "bg-foreground text-background" : "bg-muted/50 text-muted-foreground hover:text-foreground"
            }`}
          >
            <ArrowUpDown className="h-2.5 w-2.5" /> {s}
          </button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr] xl:items-stretch">
        {/* ── Scrollable market table ───────────────────────────── */}
        <SectionCard
          title={`${activeCommodity} — market comparison`}
          description={`${filtered.length} mandis · ${isLoading ? "loading…" : `${sort}-sorted`}`}
          accent="blue"
          className="flex h-full flex-col"
        >
          <div
            className="-m-5 flex min-h-0 flex-1 flex-col overflow-hidden border-t border-border"
            style={{ height: PANEL_BODY_H }}
          >
            <div className="min-h-0 flex-1 overflow-auto">
              <table className="w-full min-w-[580px] text-[13px]">
              <thead className="sticky top-0 z-10 bg-muted/95 backdrop-blur-sm shadow-[0_1px_0_0_var(--border)]">
                <tr className="text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                  <th className="px-5 py-3">#</th>
                  <th className="px-3 py-3">Market</th>
                  <th className="px-3 py-3">State</th>
                  <th className="px-3 py-3 text-right">Distance</th>
                  <th className="px-3 py-3 text-right">Price /q</th>
                  <th className="px-3 py-3 text-right">7d trend</th>
                  <th className="px-3 py-3">Demand</th>
                  <th className="px-3 py-3">Risk</th>
                  <th className="px-3 py-3 text-right">AI score</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m, i) => {
                  const key = marketKey(m);
                  const isSelected = selectedKey === key;
                  return (
                    <tr
                      key={key}
                      onClick={() => setSelectedKey(key)}
                      className={`cursor-pointer border-b border-border/50 transition-colors hover:bg-muted/30 ${
                        m.recommendation === "BEST" ? "bg-[oklch(0.29_0.088_158)]/3" : ""
                      } ${isSelected ? "ring-1 ring-inset ring-[oklch(0.29_0.088_158)]/40 bg-[oklch(0.29_0.088_158)]/8" : ""}`}
                    >
                      <td className="px-5 py-3.5">
                        <span className="flex h-5 w-5 items-center justify-center rounded text-[11px] font-bold text-muted-foreground">
                          {i + 1}
                        </span>
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="font-semibold">{m.name}</div>
                        <div className="text-[11px] text-muted-foreground">{m.district}</div>
                      </td>
                      <td className="px-3 py-3.5 text-[12px] text-muted-foreground">{m.state}</td>
                      <td className="px-3 py-3.5 text-right font-mono text-[12px] tabnum text-muted-foreground">
                        {m.distance} km
                      </td>
                      <td className="px-3 py-3.5 text-right font-mono font-bold tabnum">₹{m.price.toLocaleString("en-IN")}</td>
                      <td className={`px-3 py-3.5 text-right font-mono text-[12px] font-bold tabnum ${m.forecast >= 0 ? "text-[oklch(0.518_0.174_158)]" : "text-destructive"}`}>
                        {m.forecast >= 0 ? "+" : ""}{m.forecast}%
                      </td>
                      <td className="px-3 py-3.5">
                        <DemandPill demand={m.demand} />
                      </td>
                      <td className="px-3 py-3.5"><RiskBadge level={m.risk} /></td>
                      <td className="px-3 py-3.5 text-right">
                        {m.recommendation === "BEST" ? (
                          <Badge className="gradient-ai border-0 text-white text-[9px] font-bold h-5 px-2">BEST</Badge>
                        ) : m.recommendation === "GOOD" ? (
                          <Badge variant="outline" className="text-[9px] font-bold h-5 border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]">GOOD</Badge>
                        ) : (
                          <Badge variant="outline" className="text-[9px] font-bold h-5 text-muted-foreground">{m.recommendation}</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {!isLoading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-5 py-10 text-center text-muted-foreground">
                      No markets match your filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            </div>
          </div>
        </SectionCard>

        {/* ── Map panel ─────────────────────────────────────────── */}
        <SectionCard
          title="Geospatial view"
          description={`OpenStreetMap · ${activeCommodity} mandi locations`}
          accent="green"
          className="flex h-full flex-col"
        >
          <div
            className="-m-5 flex flex-col overflow-hidden border-t border-border"
            style={{ height: PANEL_BODY_H }}
          >
            <MarketMap markets={filtered} commodity={activeCommodity} selectedKey={selectedKey} height={MAP_H} />

            <div
              className="flex shrink-0 flex-wrap items-center gap-4 border-t border-border bg-muted/20 px-5 text-[11px]"
              style={{ height: LEGEND_H }}
            >
              {[
                { label: "Low risk", color: "#1a6641" },
                { label: "Medium risk", color: "#b8860b" },
                { label: "High risk", color: "#c0392b" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: l.color }} />
                  {l.label}
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function DemandPill({ demand }: { demand: string }) {
  const cls = {
    High: "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.33_0.12_158)] border-[oklch(0.518_0.174_158)]/25",
    Medium: "bg-[oklch(0.698_0.154_66)]/10 text-[oklch(0.48_0.14_66)] border-[oklch(0.698_0.154_66)]/30",
    Low: "bg-muted text-muted-foreground border-border",
  }[demand] ?? "bg-muted text-muted-foreground border-border";
  return (
    <span className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] ${cls}`}>
      {demand}
    </span>
  );
}
