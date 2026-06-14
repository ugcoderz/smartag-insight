import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis, ReferenceLine,
} from "recharts";
import {
  Sprout, Store, Wallet, Sparkles, ShieldCheck, TrendingUp,
  MapPin, ArrowRight, AlertTriangle, CheckCircle2, Zap,
  ChevronDown, Search, X,
} from "lucide-react";
import { AppShell } from "@/components/shell";
import { KpiCard, RiskBadge, SectionCard, InsightRow, StatusDot } from "@/components/primitives";
import { useDashboard } from "@/lib/api/hooks";
import {
  CROP_CATALOGUE, CROPS_BY_CATEGORY,
  kpis as fallbackKpis, markets as fallbackMarkets,
  risks as fallbackRisks, priceForecast as fallbackForecast,
  recommendation as fallbackRec,
  type CropCategory,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/lib/i18n";
import { enterFarmerPortal } from "@/lib/auth";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · SmartAg Ops" }] }),
  component: Dashboard,
});

// ── Category display order & metadata ───────────────────────────────────
const CATEGORY_META: Record<CropCategory, { label: string; color: string }> = {
  Cereals:     { label: "Cereals & Grains", color: "oklch(0.72 0.17 75)" },
  Pulses:      { label: "Pulses & Legumes", color: "oklch(0.62 0.15 45)" },
  Oilseeds:    { label: "Oilseeds",         color: "oklch(0.75 0.18 92)" },
  Vegetables:  { label: "Vegetables",       color: "oklch(0.60 0.22 145)" },
  Fruits:      { label: "Fruits",           color: "oklch(0.75 0.18 72)" },
  "Cash Crops":{ label: "Cash Crops",       color: "oklch(0.62 0.14 260)" },
};

// ── Dashboard Welcome ────────────────────────────────────────────────────
const USER_NAME = "Rajesh Kumar";

function getTimeGreeting(t: (k: string) => string) {
  const hour = new Date().getHours();
  if (hour < 12) return t("dash_greeting_morning");
  if (hour < 17) return t("dash_greeting_afternoon");
  return t("dash_greeting_evening");
}

function DashboardWelcome({ locale, className }: { locale: string; className?: string }) {
  const { t } = useI18n();
  const dateLocale = locale === "en" ? "en-IN" : locale === "hi" ? "hi-IN" : `${locale}-IN`;
  const today = new Date().toLocaleDateString(dateLocale, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className={`min-w-0 ${className ?? ""}`}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[oklch(0.29_0.088_158)]">
        {getTimeGreeting(t)}
      </p>
      <h1 className="mt-0.5 font-display text-lg font-bold tracking-tight text-foreground md:text-xl">
        {t("dash_welcome")},{" "}
        <span className="text-gradient-ai">{USER_NAME.split(" ")[0]}</span>
      </h1>
      <p className="mt-0.5 text-[12px] text-muted-foreground md:text-sm">
        {t("dash_subtitle")}
        <span className="mx-2 text-border">·</span>
        <span className="font-medium text-foreground/70">{today}</span>
      </p>
    </div>
  );
}

// ── Crop Picker ──────────────────────────────────────────────────────────
function CropPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  const [open, setOpen]     = useState(false);
  const [query, setQuery]   = useState("");
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0, width: 0 });
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cropData = CROP_CATALOGUE[value];

  const updateMenuPosition = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setMenuStyle({
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
    });
  };

  useEffect(() => {
    if (!open) return;
    updateMenuPosition();
    const onScrollOrResize = () => updateMenuPosition();
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open, query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target)) return;
      const portal = document.getElementById("crop-picker-menu");
      if (portal?.contains(target)) return;
      setOpen(false);
      setQuery("");
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = Object.entries(CROPS_BY_CATEGORY).reduce(
    (acc, [cat, crops]) => {
      const q = query.toLowerCase();
      const matched = crops.filter((c) => !q || c.toLowerCase().includes(q));
      if (matched.length) acc[cat as CropCategory] = matched;
      return acc;
    },
    {} as Partial<Record<CropCategory, string[]>>,
  );

  return (
    <div className="relative w-full max-w-lg" ref={ref}>
      <div
        className={`flex h-11 w-full items-center gap-3 rounded-lg border bg-card px-4 text-sm font-medium shadow-card transition-all ${
          open ? "border-[oklch(0.29_0.088_158)] ring-1 ring-[oklch(0.29_0.088_158)]/25" : "border-border hover:border-[oklch(0.29_0.088_158)]/40"
        }`}
      >
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          ref={inputRef}
          value={open ? query : ""}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            setOpen(true);
            updateMenuPosition();
          }}
          placeholder={value ? `Selected: ${value}` : "Search crops..."}
          className="flex-1 bg-transparent text-foreground outline-none placeholder:text-foreground/80"
        />
        {cropData && !query && <span className="text-xl leading-none">{cropData.emoji}</span>}
        {query && (
          <button
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          <motion.div
            id="crop-picker-menu"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            style={{ top: menuStyle.top, left: menuStyle.left, width: menuStyle.width }}
            className="fixed z-[9999] overflow-hidden rounded-xl border border-border bg-card shadow-overlay"
          >
            <div className="max-h-[min(380px,calc(100vh-120px))] overflow-y-auto py-2">
              {Object.entries(filtered).map(([cat, crops]) => {
                const meta = CATEGORY_META[cat as CropCategory];
                return (
                  <div key={cat}>
                    <div className="flex items-center gap-2 px-3 py-1.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ background: meta.color }}
                      />
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                        {meta.label}
                      </span>
                    </div>
                    {crops.map((crop) => {
                      const c = CROP_CATALOGUE[crop];
                      const isSelected = crop === value;
                      return (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => {
                            onChange(crop);
                            setOpen(false);
                            setQuery("");
                            inputRef.current?.blur();
                          }}
                          className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                            isSelected
                              ? "bg-primary/8 font-semibold text-primary"
                              : "text-foreground/80 hover:bg-accent hover:text-foreground"
                          }`}
                        >
                          <span className="w-6 shrink-0 text-center text-lg leading-none">{c.emoji}</span>
                          <span className="flex-1">{crop}</span>
                          <span
                            className="rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase"
                            style={{ background: `${meta.color}18`, color: meta.color }}
                          >
                            {cat}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              {Object.keys(filtered).length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No crops match "{query}"
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

// ── Main Dashboard ───────────────────────────────────────────────────────
function Dashboard() {
  useEffect(() => {
    enterFarmerPortal();
  }, []);

  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const cropCatalogue = CROP_CATALOGUE[selectedCrop];
  const defaultState = cropCatalogue ? cropCatalogue.kpis.location.replace(" Region", "") : "Delhi";
  
  const { data, isLoading, isError, refetch } = useDashboard(selectedCrop, defaultState);
  const { t, locale } = useI18n();

  const cropMeta = CROP_CATALOGUE[selectedCrop];

  return (
    <AppShell
      title={
        <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-3 lg:flex-nowrap lg:gap-x-6">
          <div className="w-full shrink-0 lg:w-auto lg:max-w-md">
            <CropPicker value={selectedCrop} onChange={setSelectedCrop} />
          </div>

          <div className="hidden h-10 w-px shrink-0 bg-border lg:block" aria-hidden />

          <DashboardWelcome locale={locale} className="min-w-0 flex-1" />

          <div className="hidden h-10 w-px shrink-0 bg-border lg:block" aria-hidden />

          <div className="flex w-full shrink-0 flex-wrap items-center gap-2 sm:w-auto lg:ml-0">
            {isLoading && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[oklch(0.710_0.158_68)]/30 bg-[oklch(0.710_0.158_68)]/8 px-2.5 py-1 text-[10px] font-semibold text-[oklch(0.550_0.130_68)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[oklch(0.710_0.158_68)]" />
                {t("dash_syncing_badge")}
              </span>
            )}

            <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
              <Link to="/reports">{t("dash_export")}</Link>
            </Button>
            <Button size="sm" className="h-8 gap-1.5 gradient-ai text-white text-xs shadow-glow-green" asChild>
              <Link to="/advisor">
                <Sparkles className="h-3 w-3" />
                {t("dash_ask_ai")}
              </Link>
            </Button>
          </div>
        </div>
      }
      subtitle={null}
    >
      {isError ? (
        <div className="flex h-[60vh] flex-col items-center justify-center space-y-4 px-4 text-center">
          <AlertTriangle className="h-10 w-10 text-destructive/80" />
          <h2 className="text-lg font-semibold text-foreground">Backend Service Unavailable</h2>
          <p className="text-sm text-muted-foreground max-w-md">
            The dashboard requires live API data, but the backend server is unreachable. Please run <code className="rounded bg-muted px-1 py-0.5 text-xs text-primary">python backend/start.py</code> or <code className="rounded bg-muted px-1 py-0.5 text-xs text-primary">./backend/start_backend.ps1</code> in your terminal.
          </p>
          <Button onClick={() => refetch()} variant="outline" className="mt-2 h-8 text-xs">
            Retry Connection
          </Button>
        </div>
      ) : !data || isLoading ? (
        <div className="flex h-[60vh] flex-col items-center justify-center space-y-4 px-4 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="animate-pulse text-sm font-medium text-muted-foreground">Loading live APMC market intelligence...</p>
          <p className="text-xs text-muted-foreground/80 max-w-sm">
            Running ML forecasts on live mandi data. This usually takes 15–30 seconds.
          </p>
        </div>
      ) : (
        <DashboardContent data={data} selectedCrop={selectedCrop} cropMeta={cropMeta} />
      )}
    </AppShell>
  );
}

function DashboardContent({ data, selectedCrop, cropMeta }: { data: any; selectedCrop: string; cropMeta: any }) {
  const { t } = useI18n();
  const kpis = data.kpis;
  const markets = data.markets;
  const risks = data.risks;
  const priceForecast = data.forecast;
  const rec = data.recommendation;
  const quality = data.data_quality?.overall_score ?? 94.2;
  const topMarket = markets[0];
  
  return (
    <>
      {/* ── Crop summary banner ─────────────────────────────────────────── */}
      {cropMeta && (
        <motion.div
          key={selectedCrop}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-border/70 bg-card/60 px-5 py-3.5 shadow-card backdrop-blur-sm"
        >
          <span className="text-3xl leading-none">{cropMeta.emoji}</span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-base font-bold">{selectedCrop}</h2>
              <Badge
                variant="outline"
                className="h-5 text-[9px] font-bold"
                style={{ borderColor: `${cropMeta.color}40`, color: cropMeta.color }}
              >
                {cropMeta.category}
              </Badge>
            </div>
            <p className="text-[12px] text-muted-foreground">
              {cropMeta.kpis.location} · MSP base ₹{cropMeta.kpis.expectedPrice.toLocaleString("en-IN")}/q
            </p>
          </div>
          <div className="ml-auto flex flex-wrap gap-6">
            <CropStat label="Best Market"  value={cropMeta.kpis.recommendedMarket.split(" ")[0]} />
            <CropStat label="Today Price"  value={`₹${cropMeta.kpis.expectedPrice.toLocaleString("en-IN")}/q`} />
            <CropStat label="Risk Level"   value={<RiskBadge level={cropMeta.kpis.risk} />} />
            <CropStat label="AI Confidence" value={`${cropMeta.kpis.confidence}%`} />
          </div>
        </motion.div>
      )}

      {/* ── KPI strip ───────────────────────────────────────────────────── */}
      <motion.div
        key={`kpi-${selectedCrop}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5"
      >
        <KpiCard
          label={t("kpi_active_crop")}
          value={kpis.crop}
          hint={kpis.location}
          icon={<Sprout className="h-3.5 w-3.5" />}
          accent="green"
        />
        <KpiCard
          label={t("kpi_top_market")}
          value={kpis.recommended_market.split(" ")[0]}
          hint={`₹${Math.round(kpis.expected_price).toLocaleString("en-IN")}/q`}
          icon={<Store className="h-3.5 w-3.5" />}
          accent="blue"
        />
        <KpiCard
          label={t("kpi_expected_profit")}
          value={`₹${Math.round(kpis.expected_profit).toLocaleString("en-IN")}`}
          delta={{ value: `${rec.sell_pct >= 65 ? "+" : ""}${(rec.sell_pct - 55).toFixed(1)}%`, up: rec.sell_pct >= 65 }}
          icon={<Wallet className="h-3.5 w-3.5" />}
          accent="green"
        />
        <KpiCard
          label={t("kpi_ai_confidence")}
          value={`${kpis.confidence}%`}
          hint={t("kpi_model_ensemble")}
          icon={<Sparkles className="h-3.5 w-3.5" />}
          accent="blue"
        />
        <KpiCard
          label={t("kpi_risk_level")}
          value={<RiskBadge level={kpis.risk} />}
          hint={t("kpi_risk_stable")}
          icon={<ShieldCheck className="h-3.5 w-3.5" />}
        />
      </motion.div>

      {/* ── AI recommendation + chart ─────────────────────────────────── */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">

        {/* AI hero card */}
        <motion.div
          key={`ai-${selectedCrop}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.05 }}
          className="relative overflow-hidden rounded-xl border border-border bg-card shadow-elevated xl:col-span-2"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] gradient-ai" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[oklch(0.520_0.210_260)]/8 blur-2xl" />

          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[oklch(0.520_0.210_260)]/20 bg-[oklch(0.520_0.210_260)]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[oklch(0.520_0.210_260)]">
                <Sparkles className="h-2.5 w-2.5" /> {t("ai_badge")}
              </span>
              <span className="text-[11px] text-muted-foreground">{cropMeta?.emoji} {selectedCrop} · {t("ai_sub")}</span>
            </div>

            <h2 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight md:text-2xl">
              {rec.headline}
            </h2>

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <DataCell label={t("ai_market")}     value={rec.market}                                        sub={rec.state} />
              <DataCell label={t("ai_revenue")}    value={`₹${rec.expected_revenue.toLocaleString("en-IN")}`} sub={t("ai_net_margin")} />
              <DataCell label={t("ai_confidence")} value={`${rec.confidence}%`}                              sub={t("ai_ensemble")} />
              <DataCell label={t("ai_spot_price")} value={`₹${Math.round(kpis.expected_price).toLocaleString("en-IN")}`} sub={t("ai_per_quintal")} />
            </div>

            {/* Sell/Hold gauge */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                  <span className="text-[oklch(0.310_0.095_160)]">Sell {rec.sell_pct}%</span>
                  <span className="text-muted-foreground">Hold {rec.hold_pct}% · {rec.hold_days}d</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    key={`gauge-${selectedCrop}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${rec.sell_pct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full gradient-ai rounded-full"
                  />
                </div>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5 border-l-2 border-[oklch(0.310_0.095_160)]/20 pl-4">
              {rec.insights.map((text) => (
                <InsightRow key={text} text={text} />
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <Button className="h-8 gap-1.5 gradient-ai text-white text-xs shadow-glow-green">
                {t("ai_apply")} <ArrowRight className="h-3 w-3" />
              </Button>
              <Button variant="outline" size="sm" className="h-8 text-xs" asChild>
                <Link to="/advisor">{t("ai_analyse")}</Link>
              </Button>
              <Button variant="ghost" size="sm" className="h-8 text-xs" asChild>
                <Link to="/market">{t("ai_compare")}</Link>
              </Button>
            </div>
          </div>
        </motion.div>

        {/* 7-day forecast chart */}
        <SectionCard
          title={t("forecast_title")}
          description={`${selectedCrop} · ${topMarket?.name ?? "Top Market"} · APMC feed`}
          accent="green"
        >
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={priceForecast.filter((p) => p.predicted != null).slice(-8)}
                margin={{ left: -22, right: 4, top: 4, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="fg1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="oklch(0.310 0.095 160)" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="oklch(0.310 0.095 160)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fb1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="oklch(0.520 0.210 260)" stopOpacity={0.09} />
                    <stop offset="100%" stopColor="oklch(0.520 0.210 260)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.88 0.008 250)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fontFamily: "Inter" }} stroke="oklch(0.70 0.008 250)" />
                <YAxis tick={{ fontSize: 10, fontFamily: "Inter" }} stroke="oklch(0.70 0.008 250)" domain={["dataMin - 80", "dataMax + 80"]} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.88 0.008 250)", fontSize: 12, boxShadow: "0 4px 16px -4px oklch(0 0 0 / 0.12)" }}
                  formatter={(v: unknown) => [`₹${v}`, ""]}
                />
                <ReferenceLine x="Today" stroke="oklch(0.310 0.095 160)" strokeDasharray="4 4" strokeWidth={1.5} />
                <Area type="monotone" dataKey="upper" stroke="none" fill="url(#fb1)" />
                <Area
                  type="monotone" dataKey="predicted"
                  stroke="oklch(0.310 0.095 160)" strokeWidth={2}
                  fill="url(#fg1)"
                  dot={{ r: 2.5, fill: "oklch(0.310 0.095 160)", strokeWidth: 0 }}
                  activeDot={{ r: 4, fill: "oklch(0.310 0.095 160)", stroke: "white", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[oklch(0.530_0.178_160)]">
              <TrendingUp className="h-3 w-3" />
              {topMarket ? `${topMarket.forecast >= 0 ? "+" : ""}${topMarket.forecast}% ${t("forecast_trend")}` : t("forecast_live")}
            </div>
            <Button variant="ghost" size="sm" className="h-7 text-[11px] gap-1" asChild>
              <Link to="/forecast">{t("forecast_full")} <ArrowRight className="h-3 w-3" /></Link>
            </Button>
          </div>
        </SectionCard>
      </div>

      {/* ── Market table + Risk ────────────────────────────────────────── */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">

        {/* Market table */}
        <SectionCard
          title={t("market_title")}
          description={`${markets.length} ${t("market_ranked")}`}
          accent="blue"
          className="xl:col-span-2"
          action={
            <Button variant="ghost" size="sm" className="h-7 text-[11px] gap-1" asChild>
              <Link to="/market">{t("market_view_all")} <ArrowRight className="h-3 w-3" /></Link>
            </Button>
          }
        >
          <div className="overflow-x-auto -mx-5">
            <table className="w-full min-w-[540px] text-[13px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                  <th className="px-5 py-2.5">#</th>
                  <th className="px-3 py-2.5">{t("market_col")}</th>
                  <th className="px-3 py-2.5 text-right">{t("market_price")}</th>
                  <th className="px-3 py-2.5 text-right">{t("market_trend")}</th>
                  <th className="px-3 py-2.5">{t("market_demand")}</th>
                  <th className="px-3 py-2.5">{t("market_risk")}</th>
                  <th className="px-3 py-2.5 text-right">{t("market_status")}</th>
                </tr>
              </thead>
              <tbody>
                {markets.slice(0, 6).map((m, i) => (
                  <tr key={m.name} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                    <td className="px-5 py-3 font-mono text-[12px] text-muted-foreground/60">{i + 1}</td>
                    <td className="px-3 py-3">
                      <div className="font-semibold">{m.name}</div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                        <MapPin className="h-2.5 w-2.5" /> {m.distance} km
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-semibold tabnum">
                      ₹{m.price.toLocaleString("en-IN")}
                    </td>
                    <td className={`px-3 py-3 text-right font-mono text-[12px] font-semibold tabnum ${m.forecast >= 0 ? "text-[oklch(0.530_0.178_160)]" : "text-destructive"}`}>
                      {m.forecast >= 0 ? "+" : ""}{m.forecast}%
                    </td>
                    <td className="px-3 py-3 text-[12px] text-muted-foreground">{m.demand}</td>
                    <td className="px-3 py-3"><RiskBadge level={m.risk} /></td>
                    <td className="px-3 py-3 text-right">
                      {m.recommendation === "BEST" ? (
                        <Badge className="gradient-ai border-0 text-white text-[9px] font-bold h-5 px-1.5">BEST</Badge>
                      ) : m.recommendation === "GOOD" ? (
                        <Badge variant="outline" className="text-[9px] font-bold h-5 px-1.5 border-[oklch(0.310_0.095_160)]/40 text-[oklch(0.310_0.095_160)]">GOOD</Badge>
                      ) : m.recommendation === "AVOID" ? (
                        <Badge variant="outline" className="text-[9px] font-bold h-5 px-1.5 border-destructive/40 text-destructive">AVOID</Badge>
                      ) : (
                        <Badge variant="outline" className="text-[9px] font-bold h-5 px-1.5">{m.recommendation}</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Risk + System */}
        <div className="space-y-4">
          <SectionCard
            title={t("risk_title")}
            description={`${selectedCrop} · ${t("risk_live")}`}
            accent="red"
            action={
              <Button variant="ghost" size="sm" className="h-7 text-[11px] gap-1" asChild>
                <Link to="/risk">{t("risk_detail")} <ArrowRight className="h-3 w-3" /></Link>
              </Button>
            }
          >
            <div className="space-y-3">
              {risks.map((r) => (
                <div key={r.name} className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="truncate font-medium">{r.name}</span>
                      <span className="ml-2 font-mono font-semibold tabnum">{r.value}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        key={`risk-${selectedCrop}-${r.name}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${r.value}%` }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                        className={`h-full rounded-full ${
                          r.level === "High"
                            ? "bg-destructive"
                            : r.level === "Medium"
                            ? "bg-[oklch(0.710_0.158_68)]"
                            : "bg-[oklch(0.530_0.178_160)]"
                        }`}
                      />
                    </div>
                  </div>
                  <RiskBadge level={r.level} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title={t("sys_title")} description={t("sys_infra")}>
            <div className="divide-y divide-border">
              <StatusDot label={t("sys_ingestion")} status="active" />
              <StatusDot label={t("sys_forecast")}  status="active" />
              <StatusDot label={t("sys_decision")}  status="active" />
              <StatusDot label={t("sys_quality")}   status="active" />
            </div>
            <div className="mt-3.5 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-muted-foreground">{t("sys_overall")}</span>
                <span className="font-mono font-semibold tabnum">{quality}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${quality}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full gradient-ai rounded-full"
                />
              </div>
            </div>
          </SectionCard>
        </div>
      </div>



    </>
  );
}

// ── Helper components ────────────────────────────────────────────────────

function CropStat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="text-center sm:text-left">
      <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-[13px] font-semibold tabnum">{value}</div>
    </div>
  );
}

function DataCell({ label, value, sub, className }: { label: string; value: string; sub?: string; className?: string }) {
  return (
    <div className={`rounded-lg border border-border bg-muted/30 px-3 py-2.5 ${className ?? ""}`}>
      <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-[14px] font-bold tabnum">{value}</div>
      {sub && <div className="text-[10px] text-muted-foreground">{sub}</div>}
    </div>
  );
}
