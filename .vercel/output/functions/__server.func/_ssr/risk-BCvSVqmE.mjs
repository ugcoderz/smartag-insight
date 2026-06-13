import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as useRisk, A as AppShell } from "./shell-DkLndMaR.mjs";
import { R as RiskBadge, S as SectionCard, I as InsightRow } from "./primitives-Mvo4Xq9I.mjs";
import { C as CropMarketBar } from "./crop-market-bar-CHcC2af6.mjs";
import "../_libs/react-dom.mjs";
import { T as TriangleAlert, b as ShieldAlert, c as Truck, d as Cloud, e as TrendingDown } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, L as LineChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Line } from "../_libs/recharts.mjs";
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
const ICONS = {
  "Price Volatility": TrendingDown,
  "Arrival Shock": TriangleAlert,
  "Weather Risk": Cloud,
  "Transport Risk": Truck
};
function RiskPage() {
  const [selection, setSelection] = reactExports.useState(null);
  const {
    data,
    isLoading,
    isFetching,
    error
  } = useRisk(selection?.commodity ?? "", selection?.market, selection?.state);
  if (!selection) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Risk Center", subtitle: "Live volatility, weather, and logistics risk from APMC data", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4", children: Array.from({
        length: 4
      }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 animate-pulse rounded-lg bg-muted" }, i)) })
    ] });
  }
  if (isLoading && !data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Risk Center", subtitle: "Computing risk indices…", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 px-4 py-3 text-[13px] text-muted-foreground", children: [
        "Analysing ",
        selection.commodity,
        " at ",
        selection.market,
        ", ",
        selection.state,
        ". This may take 15–30 seconds."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4", children: Array.from({
        length: 4
      }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 animate-pulse rounded-lg bg-muted" }, i)) })
    ] });
  }
  if (error || !data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Risk Center", subtitle: "Could not load risk profile", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted-foreground", children: "Backend unavailable or no data for this mandi. Ensure the API is running and try another crop or market." })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Risk Center", subtitle: `${data.commodity} · ${data.market}, ${data.state} · live APMC + weather indices`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CropMarketBar, { value: selection, onChange: setSelection }),
    isFetching && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 text-[11px] text-muted-foreground", children: "Refreshing risk indices…" }),
    data.metrics.some((r) => r.level === "High") && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] font-bold uppercase tracking-[0.08em] text-destructive", children: "Critical alert" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[13px] text-muted-foreground", children: data.action.immediate })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4", children: data.metrics.map((r) => {
      const Icon = ICONS[r.name] ?? TriangleAlert;
      const levelColor = r.level === "Low" ? {
        bar: "bg-[oklch(0.518_0.174_158)]",
        icon: "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.29_0.088_158)]"
      } : r.level === "Medium" ? {
        bar: "bg-[oklch(0.698_0.154_66)]",
        icon: "bg-[oklch(0.698_0.154_66)]/10 text-[oklch(0.55_0.14_66)]"
      } : {
        bar: "bg-destructive",
        icon: "bg-destructive/10 text-destructive"
      };
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-lg border border-border bg-card shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute inset-x-0 top-0 h-0.5 ${levelColor.bar}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid h-8 w-8 place-items-center rounded-md ${levelColor.icon}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: r.level })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-[12px] text-muted-foreground", children: r.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 font-display text-3xl font-bold tabnum", children: [
            r.value,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-normal text-muted-foreground", children: "/100" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-[11px] text-muted-foreground", children: [
            "7d change:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${r.delta.startsWith("+") ? "text-destructive" : "text-[oklch(0.518_0.174_158)]"}`, children: r.delta })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 h-1.5 overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-full rounded-full ${levelColor.bar}`, style: {
            width: `${r.value}%`
          } }) })
        ] })
      ] }, r.name);
    }) }),
    data.metrics.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 rounded-lg border border-border bg-muted/30 px-4 py-8 text-center text-[13px] text-muted-foreground", children: "No risk metrics available for this selection." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 grid gap-4 xl:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { title: "Risk Timeline", description: "Last 7 price-report days — composite risk indices", accent: "red", className: "xl:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: data.timeline, margin: {
          left: -10,
          right: 12,
          top: 4,
          bottom: 0
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { stroke: "oklch(0.90 0.007 248)", strokeDasharray: "3 3", vertical: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", tick: {
            fontSize: 10,
            fontFamily: "Manrope"
          }, stroke: "oklch(0.72 0.007 248)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: {
            fontSize: 10,
            fontFamily: "Manrope"
          }, stroke: "oklch(0.72 0.007 248)", domain: [0, 100] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            borderRadius: 6,
            border: "1px solid oklch(0.90 0.007 248)",
            fontSize: 12
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "price", name: "Price volatility", stroke: "oklch(0.505 0.205 258)", strokeWidth: 2, dot: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "arrival", name: "Arrival shock", stroke: "oklch(0.522 0.222 27)", strokeWidth: 2, dot: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "weather", name: "Weather risk", stroke: "oklch(0.29 0.088 158)", strokeWidth: 2, dot: false }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { dataKey: "transport", name: "Transport risk", stroke: "oklch(0.698 0.154 66)", strokeWidth: 2, dot: false })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex flex-wrap gap-4 text-[11px]", children: [{
          label: "Price volatility",
          color: "oklch(0.505 0.205 258)"
        }, {
          label: "Arrival shock",
          color: "oklch(0.522 0.222 27)"
        }, {
          label: "Weather risk",
          color: "oklch(0.29 0.088 158)"
        }, {
          label: "Transport risk",
          color: "oklch(0.698 0.154 66)"
        }].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-4 rounded-sm", style: {
            backgroundColor: l.color
          } }),
          l.label
        ] }, l.label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "AI Risk Explanation", description: "Derived from live mandi + weather feeds", accent: "amber", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: data.explanation.map((exp, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(InsightRow, { text: exp, variant: i === 0 ? "amber" : "default" }, i)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Recommended Action", accent: "red", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-destructive/20 bg-destructive/5 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-[0.08em] text-destructive", children: "Immediate action" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-[13px] text-muted-foreground leading-relaxed", children: data.action.immediate })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-[oklch(0.698_0.154_66)]/25 bg-[oklch(0.698_0.154_66)]/5 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-[0.08em] text-[oklch(0.55_0.14_66)]", children: "Monitor" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-[13px] text-muted-foreground leading-relaxed", children: data.action.monitor })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  RiskPage as component
};
