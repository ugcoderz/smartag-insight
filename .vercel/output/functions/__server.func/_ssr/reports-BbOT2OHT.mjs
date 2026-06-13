import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useReports, u as useCommodities, a as useHealth, b as useDataQuality, e as useDashboard, c as useRisk, A as AppShell, f as api } from "./shell-DkLndMaR.mjs";
import { b as StatChip, S as SectionCard, R as RiskBadge } from "./primitives-Mvo4Xq9I.mjs";
import { B as Button } from "./brand-logo-CXTPUTDv.mjs";
import { B as Badge } from "./badge-DStmABdG.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BPU9l_yj.mjs";
import "../_libs/react-dom.mjs";
import { f as Sprout, F as FileText, g as Download, D as Database, b as ShieldAlert, h as TrendingUp } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, A as AreaChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, b as Area, L as LineChart, a as Line } from "../_libs/recharts.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "./input-CwGWuYtA.mjs";
import "../_libs/radix-ui__react-separator.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/radix-ui__react-tooltip.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "./router-n1yI0Fn8.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "./theme-switcher-BnFt23M7.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/es-toolkit.mjs";
import "../_libs/reselect.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/reduxjs__toolkit.mjs";
import "../_libs/redux.mjs";
import "../_libs/immer.mjs";
import "../_libs/redux-thunk.mjs";
import "../_libs/react-redux.mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
function fmt(n) {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}
function ReportsPage() {
  const {
    data: reports,
    isLoading: reportsLoading
  } = useReports();
  const {
    data: commodities
  } = useCommodities();
  const {
    data: health
  } = useHealth();
  const {
    data: quality,
    isLoading: qualityLoading
  } = useDataQuality();
  const [commodity, setCommodity] = reactExports.useState("Wheat");
  const [downloading, setDownloading] = reactExports.useState(null);
  const [downloadError, setDownloadError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (commodities?.length) {
      setCommodity((prev) => commodities.some((c) => c.name === prev) ? prev : commodities[0].name);
    }
  }, [commodities]);
  const meta = commodities?.find((c) => c.name === commodity);
  const {
    data: dashboard,
    isLoading: dashLoading
  } = useDashboard(commodity);
  const {
    data: riskData,
    isLoading: riskLoading
  } = useRisk(commodity, meta?.best_market, meta?.best_state);
  const loading = reportsLoading || qualityLoading;
  const downloadPdf = async (reportType, label) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Reports", subtitle: "Audit-ready exports, dataset analytics, and live intelligence summaries from APMC records.", actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: `h-6 text-[10px] font-bold ${health?.status === "ok" ? "border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]" : "border-destructive/30 text-destructive"}`, children: health?.status === "ok" ? "API online" : "API offline" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "h-8 gap-1.5 gradient-ai text-white text-xs shadow-glow-green", disabled: !!downloading || health?.status !== "ok", onClick: () => downloadPdf("full", "full"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
      downloading === "full" ? "Generating…" : "Download full PDF"
    ] })
  ] }), children: [
    downloadError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-[13px] text-muted-foreground", children: downloadError }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Data quality", value: quality ? `${quality.overall_score}%` : "—", delta: quality?.validation ?? "Loading…" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Price records", value: quality?.records.prices?.toLocaleString("en-IN") ?? "—", delta: "APMC modal prices" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Commodities", value: commodities?.length.toString() ?? "—", delta: "In dataset" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Last updated", value: quality?.last_updated ? new Date(quality.last_updated).toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric"
      }) : "—", delta: quality?.ingestion ?? "" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: commodity, onValueChange: setCommodity, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 w-[220px] text-[13px] font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-3.5 w-3.5 text-[oklch(0.29_0.088_158)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-64", children: (commodities ?? []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.name, children: [
          c.name,
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-[11px] text-muted-foreground", children: [
            c.market_count,
            " mandis"
          ] })
        ] }, c.name)) })
      ] }),
      meta && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[12px] text-muted-foreground", children: [
        "Best mandi: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: meta.best_market }),
        ", ",
        meta.best_state,
        "· avg ",
        fmt(meta.avg_price),
        "/q"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 xl:grid-cols-[1.2fr_1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Available reports", description: loading ? "Loading report catalogue…" : `${reports?.length ?? 0} documents · generated from live datasets`, accent: "blue", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48 animate-pulse rounded-lg bg-muted" }) : !reports?.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted-foreground", children: "No reports available — start the backend to load datasets." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 -mb-5 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[480px] text-[13px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-2.5", children: "Report" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5", children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5", children: "Generated" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-right", children: "Size" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-right", children: "Export" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: reports.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/50 transition-colors hover:bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[oklch(0.29_0.088_158)]/10 text-[oklch(0.29_0.088_158)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: r.name })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[10px] font-bold h-5", children: r.type }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-[12px] text-muted-foreground", children: r.date }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-right font-mono text-[12px] tabnum text-muted-foreground", children: r.size }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "h-7 gap-1.5 text-[11px]", disabled: !!downloading || health?.status !== "ok", onClick: () => downloadPdf(r.report_type, r.name), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3 w-3" }),
            downloading === r.name ? "…" : "PDF"
          ] }) })
        ] }, r.name)) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Dataset health", description: "Live ingestion & engine status", accent: "green", children: qualityLoading || !quality ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-48 animate-pulse rounded-lg bg-muted" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        [{
          icon: Database,
          label: "Ingestion",
          value: quality.ingestion
        }, {
          icon: ShieldAlert,
          label: "Validation",
          value: quality.validation
        }, {
          icon: TrendingUp,
          label: "Forecast engine",
          value: quality.forecast_engine
        }, {
          icon: Sprout,
          label: "Decision engine",
          value: quality.decision_engine
        }].map(({
          icon: Icon,
          label,
          value
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-md border border-border bg-muted/30 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-[12px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
            " ",
            label
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "h-5 text-[10px] font-bold", children: value })
        ] }, label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 border-t border-border pt-3", children: [{
          k: "Prices",
          v: quality.records.prices
        }, {
          k: "Production",
          v: quality.records.production
        }, {
          k: "Weather",
          v: quality.records.weather
        }].map(({
          k,
          v
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border px-2 py-2 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] font-bold uppercase tracking-wide text-muted-foreground", children: k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-[12px] font-bold tabnum", children: v?.toLocaleString("en-IN") ?? "—" })
        ] }, k)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-4 xl:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: `Price forecast · ${commodity}`, description: meta ? `${meta.best_market}, ${meta.best_state}` : "Top mandi outlook", accent: "green", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56", children: dashLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full animate-pulse rounded-lg bg-muted" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AreaChart, { data: dashboard?.forecast?.filter((p) => p.predicted != null || p.actual != null) ?? [], margin: {
        left: -10,
        right: 4,
        top: 4,
        bottom: 0
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "repFg", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.31 0.095 160)", stopOpacity: 0.25 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.31 0.095 160)", stopOpacity: 0 })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { stroke: "oklch(0.90 0.007 248)", strokeDasharray: "3 3", vertical: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", tick: {
          fontSize: 10
        }, stroke: "oklch(0.72 0.007 248)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
          fontSize: 10
        }, stroke: "oklch(0.72 0.007 248)", tickFormatter: (v) => `₹${v}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          borderRadius: 6,
          fontSize: 12
        }, formatter: (v) => [`₹${v}`, "Price"] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "actual", stroke: "oklch(0.15 0.015 248)", fill: "url(#repFg)", strokeWidth: 2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "predicted", stroke: "oklch(0.29 0.088 158)", fill: "none", strokeDasharray: "4 4", strokeWidth: 2 })
      ] }) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: `Risk timeline · ${commodity}`, description: "7-day composite indices from live mandi + weather feeds", accent: "red", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-56", children: riskLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full animate-pulse rounded-lg bg-muted" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: riskData?.timeline ?? [], margin: {
        left: -10,
        right: 4,
        top: 4,
        bottom: 0
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { stroke: "oklch(0.90 0.007 248)", strokeDasharray: "3 3", vertical: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", tick: {
          fontSize: 10
        }, stroke: "oklch(0.72 0.007 248)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 100], tick: {
          fontSize: 10
        }, stroke: "oklch(0.72 0.007 248)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          borderRadius: 6,
          fontSize: 12
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "price", name: "Volatility", stroke: "oklch(0.505 0.205 258)", strokeWidth: 2, dot: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "weather", name: "Weather", stroke: "oklch(0.29 0.088 158)", strokeWidth: 2, dot: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "transport", name: "Transport", stroke: "oklch(0.698 0.154 66)", strokeWidth: 2, dot: false })
      ] }) }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Commodity coverage", description: "APMC records available for export and analysis", accent: "amber", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-mx-5 -mb-5 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[600px] text-[13px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-2.5", children: "Crop" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-right", children: "Records" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-right", children: "Mandis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-right", children: "Avg price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5", children: "Best mandi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: (commodities ?? []).slice(0, 12).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: `border-b border-border/50 cursor-pointer transition-colors hover:bg-muted/20 ${c.name === commodity ? "bg-[oklch(0.29_0.088_158)]/5" : ""}`, onClick: () => setCommodity(c.name), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 font-semibold", children: c.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-mono text-[12px] tabnum text-muted-foreground", children: c.record_count.toLocaleString("en-IN") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-mono text-[12px] tabnum", children: c.market_count }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-mono font-bold tabnum", children: fmt(c.avg_price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3 text-[12px] text-muted-foreground", children: [
          c.best_market,
          ", ",
          c.best_state
        ] })
      ] }, c.name)) })
    ] }) }) }),
    dashboard && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Spot price", value: fmt(dashboard.kpis.expected_price), delta: dashboard.kpis.recommended_market }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Expected profit", value: fmt(dashboard.kpis.expected_profit), delta: "Per batch estimate" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "AI confidence", value: `${dashboard.kpis.confidence}%`, delta: "Hold-out accuracy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card px-4 py-3 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wide text-muted-foreground", children: "Risk level" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: dashboard.kpis.risk }) })
      ] })
    ] })
  ] });
}
export {
  ReportsPage as component
};
