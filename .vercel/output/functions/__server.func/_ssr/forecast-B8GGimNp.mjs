import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { h as useForecast, A as AppShell } from "./shell-DkLndMaR.mjs";
import { b as StatChip, S as SectionCard, I as InsightRow } from "./primitives-Mvo4Xq9I.mjs";
import { B as Badge } from "./badge-DStmABdG.mjs";
import { C as CropMarketBar } from "./crop-market-bar-CHcC2af6.mjs";
import "../_libs/react-dom.mjs";
import { T as TriangleAlert, h as TrendingUp, e as TrendingDown, l as Scale, m as Calendar } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, c as ComposedChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, d as ReferenceLine, b as Area, a as Line } from "../_libs/recharts.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "./brand-logo-CXTPUTDv.mjs";
import "../_libs/tailwind-merge.mjs";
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
import "./select-BPU9l_yj.mjs";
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
function buildOutlook(data) {
  const future = data.points.filter((p) => p.predicted != null && p.actual == null);
  const best = future.reduce((top, p) => (p.predicted ?? 0) > (top.predicted ?? 0) ? p : top, future[0] ?? {
    day: "Day +7",
    predicted: data.day7
  });
  const lows = future.map((p) => p.lower ?? p.predicted ?? 0);
  const highs = future.map((p) => p.upper ?? p.predicted ?? 0);
  const rangeLow = lows.length ? Math.min(...lows) : data.last_price;
  const rangeHigh = highs.length ? Math.max(...highs) : data.day7;
  const changeRs = data.day7 - data.last_price;
  const absChange = Math.abs(changeRs);
  let action;
  if (data.signal === "Bullish") {
    action = {
      tone: "green",
      title: "Hold if you can store",
      detail: `${data.commodity} at ${data.market} may rise to ${fmt(data.day7)} by day 7 (${data.trend_pct >= 0 ? "+" : ""}${data.trend_pct}%). Best predicted day is ${best.day} at ${fmt(best.predicted ?? data.day7)}.`
    };
  } else if (data.signal === "Bearish") {
    action = {
      tone: "red",
      title: "Consider selling soon",
      detail: `Spot is ${fmt(data.last_price)} and the 7-day outlook is ${fmt(data.day7)} (${data.trend_pct}%). Selling now may avoid an estimated ${fmt(absChange)} per quintal drop.`
    };
  } else {
    action = {
      tone: "amber",
      title: "Stable near-term outlook",
      detail: `Prices at ${data.market} are expected to stay close to ${fmt(data.last_price)} over the next week, with a narrow band of ${fmt(rangeLow)}–${fmt(rangeHigh)}.`
    };
  }
  const insights = [`Today's modal price at ${data.market}, ${data.state}: ${fmt(data.last_price)}`, `Tomorrow: ${fmt(data.tomorrow)} · Day +3: ${fmt(data.day3)} · Day +7: ${fmt(data.day7)}`, `Peak in the next 7 days: ${best.day} at ${fmt(best.predicted ?? data.day7)}`, `Expected range (with confidence band): ${fmt(rangeLow)} – ${fmt(rangeHigh)}`, `Based on ${data.history_days.toLocaleString("en-IN")} days of APMC mandi records for this market`];
  return {
    best,
    rangeLow,
    rangeHigh,
    changeRs,
    action,
    insights
  };
}
function futureFrom(data) {
  return data.points.filter((p) => p.predicted != null && p.actual == null);
}
function ForecastPage() {
  const [selection, setSelection] = reactExports.useState(null);
  const {
    data,
    isLoading,
    isFetching,
    error
  } = useForecast(selection?.commodity ?? "", selection?.market ?? "", selection?.state ?? "");
  if (!selection) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Price Forecast", subtitle: "Live APMC price forecasting from mandi history", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-80 animate-pulse rounded-lg bg-muted" })
    ] });
  }
  if (isLoading && !data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Price Forecast", subtitle: "Running ML forecast on live mandi data…", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 px-4 py-3 text-[13px] text-muted-foreground", children: [
        "Training on ",
        selection.commodity,
        " at ",
        selection.market,
        ", ",
        selection.state,
        ". This may take 15–30 seconds."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 h-80 animate-pulse rounded-lg bg-muted" })
    ] });
  }
  if (error || !data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Price Forecast", subtitle: "Could not load forecast", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted-foreground", children: "Backend unavailable or insufficient data for this mandi. Ensure the API is running and try another market." })
      ] })
    ] });
  }
  const trendUp = data.trend_pct >= 0;
  const outlook = buildOutlook(data);
  const actionStyles = {
    green: "border-[oklch(0.29_0.088_158)]/20 bg-[oklch(0.29_0.088_158)]/5 text-[oklch(0.29_0.088_158)]",
    amber: "border-[oklch(0.698_0.154_66)]/20 bg-[oklch(0.698_0.154_66)]/5 text-[oklch(0.55_0.15_66)]",
    red: "border-destructive/20 bg-destructive/5 text-destructive"
  }[outlook.action.tone];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Price Forecast", subtitle: `${data.commodity} · ${data.market}, ${data.state} · 7-day mandi price outlook`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Spot price", value: fmt(data.last_price) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "7-day outlook", value: `${trendUp ? "+" : ""}${data.trend_pct}%`, delta: data.signal }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Tomorrow", value: fmt(data.tomorrow) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Day +7", value: fmt(data.day7) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "gradient-ai border-0 text-white h-5 text-[10px] font-bold", children: [
          data.accuracy,
          "% hold-out accuracy"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: `h-5 text-[10px] font-bold ${data.signal === "Bullish" ? "border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]" : data.signal === "Bearish" ? "border-destructive/30 text-destructive" : ""}`, children: [
          data.signal === "Bullish" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "mr-1 h-2.5 w-2.5" }) : data.signal === "Bearish" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "mr-1 h-2.5 w-2.5" }) : null,
          data.signal
        ] }),
        isFetching && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: "Updating…" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-4 text-[12px] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-[oklch(0.15_0.015_248)]" }),
        "Historical actual"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-0.5 w-5 border-t-2 border-dashed border-[oklch(0.29_0.088_158)]" }),
        "AI predicted"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-6 rounded-sm bg-[oklch(0.505_0.205_258)]/20" }),
        "±3% confidence band"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { title: "7-Day Price Prediction", description: `${data.history_days} daily records · ${data.market}, ${data.state}`, accent: "green", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-80", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(ComposedChart, { data: data.points, margin: {
        left: -10,
        right: 12,
        top: 12,
        bottom: 0
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "bandFill", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.505 0.205 258)", stopOpacity: 0.18 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.505 0.205 258)", stopOpacity: 0.02 })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { stroke: "oklch(0.90 0.007 248)", strokeDasharray: "3 3", vertical: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", tick: {
          fontSize: 10,
          fontFamily: "Manrope"
        }, stroke: "oklch(0.72 0.007 248)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
          fontSize: 10,
          fontFamily: "Manrope"
        }, stroke: "oklch(0.72 0.007 248)", domain: ["dataMin - 100", "dataMax + 100"], tickFormatter: (v) => `₹${v}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
          borderRadius: 6,
          border: "1px solid oklch(0.90 0.007 248)",
          fontSize: 12,
          fontFamily: "Manrope"
        }, formatter: (v, name) => [typeof v === "number" ? fmt(v) : v, name === "actual" ? "Actual" : name === "predicted" ? "Predicted" : String(name)] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ReferenceLine, { x: data.points.find((p) => p.day === "Today")?.day ?? data.points.find((p) => p.actual != null && p.predicted != null && !p.lower)?.day, stroke: "oklch(0.29 0.088 158)", strokeDasharray: "5 4", strokeWidth: 1.5, label: {
          value: "Today",
          fontSize: 10,
          fill: "oklch(0.29 0.088 158)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "upper", stroke: "none", fill: "url(#bandFill)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "lower", stroke: "none", fill: "oklch(1 0 0)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "actual", stroke: "oklch(0.15 0.015 248)", strokeWidth: 2.5, dot: false, connectNulls: false }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "predicted", stroke: "oklch(0.29 0.088 158)", strokeWidth: 2.5, strokeDasharray: "6 4", dot: {
          r: 3,
          fill: "oklch(0.29 0.088 158)",
          strokeWidth: 0
        }, connectNulls: true })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Spot", value: fmt(data.last_price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Tomorrow", value: fmt(data.tomorrow) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Day +3", value: fmt(data.day3) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Day +7", value: fmt(data.day7), delta: `${trendUp ? "+" : ""}${data.trend_pct}%` })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { title: "Price Insights", description: `What the next 7 days look like for ${data.commodity} at ${data.market}`, accent: "blue", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Best day to sell", value: outlook.best.day, delta: fmt(outlook.best.predicted ?? data.day7) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "7-day change", value: `${trendUp ? "+" : ""}${data.trend_pct}%`, delta: fmt(Math.abs(outlook.changeRs)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Forecast low", value: fmt(outlook.rangeLow) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatChip, { label: "Forecast high", value: fmt(outlook.rangeHigh) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-2", children: outlook.insights.map((line, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(InsightRow, { text: line }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `mt-4 rounded-md border px-4 py-3 ${actionStyles}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em]", children: [
          data.signal === "Bullish" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3 w-3" }) : data.signal === "Bearish" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-3 w-3" }),
          "AI recommendation · ",
          data.signal
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[13px] font-semibold", children: outlook.action.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[12px] leading-relaxed text-muted-foreground", children: outlook.action.detail })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 grid gap-2 grid-cols-2 sm:grid-cols-4 lg:grid-cols-7", children: futureFrom(data).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-md border border-border bg-muted/20 px-3 py-2 text-[12px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
          p.day
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold tabnum", children: fmt(p.predicted ?? 0) })
      ] }, p.day)) })
    ] }) })
  ] });
}
export {
  ForecastPage as component
};
