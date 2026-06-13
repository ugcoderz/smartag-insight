import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as BrandLogo, B as Button } from "./brand-logo-CXTPUTDv.mjs";
import { B as Badge } from "./badge-DStmABdG.mjs";
import { a as ThemeSwitcher } from "./theme-switcher-BnFt23M7.mjs";
import { s as ArrowRight, j as ChevronRight, H as CircleCheck, M as MapPin, h as TrendingUp, r as ShieldCheck, p as Sparkles, z as FileChartColumnIncreasing, v as ChartColumn, D as Database, y as ChartLine, I as Wheat, J as CloudRain, K as Users, q as Store, N as Building2 } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./router-n1yI0Fn8.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const NAV = [{
  href: "#platform",
  label: "Platform"
}, {
  href: "#features",
  label: "Features"
}, {
  href: "#data",
  label: "Data"
}, {
  href: "#use-cases",
  label: "Use cases"
}];
const STATS = [{
  value: "1.1M+",
  label: "APMC price records",
  sub: "Agmarknet 2024–25"
}, {
  value: "345K+",
  label: "Production rows",
  sub: "State crop yields"
}, {
  value: "91K+",
  label: "Weather days",
  sub: "Pan-India daily"
}, {
  value: "23",
  label: "Commodities",
  sub: "Live mandi coverage"
}];
const FEATURES = [{
  icon: MapPin,
  title: "Market Intelligence",
  desc: "Rank mandis by price, distance, demand, and net expected revenue on an interactive map and leaderboard.",
  tag: "Market Intel"
}, {
  icon: TrendingUp,
  title: "Price Forecasting",
  desc: "7-day ML forecasts trained on mandi history with confidence bands and sell/hold signals per crop.",
  tag: "Forecast"
}, {
  icon: ShieldCheck,
  title: "Risk Center",
  desc: "Composite risk scores for price volatility, arrivals, weather stress, and transport — with action playbooks.",
  tag: "Risk"
}, {
  icon: Sparkles,
  title: "AI Advisor",
  desc: "Conversational guidance grounded in live APMC data. Ask where to sell, when to hold, and what to watch.",
  tag: "AI"
}, {
  icon: FileChartColumnIncreasing,
  title: "Operational Reports",
  desc: "Export PDF reports with mandi prices, forecasts, risk metrics, and AI recommendations for your team.",
  tag: "Reports"
}, {
  icon: ChartColumn,
  title: "Command Dashboard",
  desc: "Single view of KPIs, top markets, forecast charts, and the latest AI recommendation for your active crop.",
  tag: "Dashboard"
}];
const USE_CASES = [{
  icon: Users,
  role: "Farmer Producer Organisations",
  desc: "Coordinate member sales across multiple mandis with shared price visibility and timing guidance."
}, {
  icon: Store,
  role: "Commodity traders & aggregators",
  desc: "Monitor spread opportunities, forecast short-term moves, and reduce exposure before price corrections."
}, {
  icon: Building2,
  role: "Agri operations teams",
  desc: "Run daily stand-ups from one console — markets, risk, forecasts, and exportable reports for leadership."
}];
const DATA_SOURCES = [{
  icon: Database,
  name: "Agmarknet APMC prices",
  detail: "Modal prices by mandi, state, and date"
}, {
  icon: Wheat,
  name: "Crop production",
  detail: "State-wise production volumes"
}, {
  icon: CloudRain,
  name: "Daily weather",
  detail: "Rainfall and temperature history"
}];
const fadeUp = {
  initial: {
    opacity: 0,
    y: 20
  },
  whileInView: {
    opacity: 1,
    y: 0
  },
  viewport: {
    once: true,
    margin: "-40px"
  },
  transition: {
    duration: 0.45
  }
};
function LandingPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex h-[56px] max-w-6xl items-center justify-between px-5 md:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { size: "md" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[15px] font-bold tracking-tight", children: "SmartAg Ops" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden items-center gap-1 md:flex", children: NAV.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: item.href, className: "rounded-md px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground", children: item.label }, item.href)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeSwitcher, { compact: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "sm", className: "hidden h-9 text-[13px] sm:inline-flex", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", children: "Sign in" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "h-9 gap-1.5 px-4 gradient-ai text-white text-[13px] shadow-glow-green", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", children: [
          "Open platform ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5" })
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 gradient-mesh page-glow", "aria-hidden": true }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24 lg:gap-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 16
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.5
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-primary" })
            ] }),
            "Live Agmarknet · APMC mandi feed"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 font-display text-[2.35rem] font-bold leading-[1.06] tracking-tight md:text-5xl lg:text-[3.25rem]", children: [
            "Mandi intelligence for",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-ai", children: "modern agri operations" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground md:text-base", children: "SmartAg Ops unifies live mandi prices, machine-learning forecasts, risk monitoring, and an AI advisor — so your team decides where and when to sell with confidence." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", className: "h-11 gap-2 px-6 gradient-ai text-white shadow-glow-green", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/auth", children: [
              "Sign in to platform ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", variant: "outline", className: "h-11 gap-2 px-6", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard", children: [
              "View live dashboard ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-8 grid gap-2 sm:grid-cols-2", children: ["Official APMC price datasets", "PDF export for field teams", "Multi-crop mandi coverage", "Enterprise-ready console"].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 text-[12px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 shrink-0 text-primary" }),
            item
          ] }, item)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 24
        }, animate: {
          opacity: 1,
          y: 0
        }, transition: {
          duration: 0.55,
          delay: 0.1
        }, className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl", "aria-hidden": true }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-destructive/60" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-amber/60" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary/60" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "Operations Dashboard" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-0 border-b border-border sm:grid-cols-3", children: [{
              label: "Spot price",
              value: "₹2,450",
              sub: "Wheat · modal"
            }, {
              label: "7-day outlook",
              value: "+3.2%",
              sub: "Bullish signal"
            }, {
              label: "Top mandi",
              value: "Chennai",
              sub: "Highest net score"
            }].map((kpi) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground", children: kpi.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl font-bold tabnum", children: kpi.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: kpi.sub })
            ] }, kpi.label)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold", children: "AI Recommendation" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "h-5 border-0 bg-primary/10 text-[10px] text-primary", children: "Live" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/15 bg-primary/5 p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] font-semibold leading-snug", children: "Sell 70% at Chennai APMC — hold remainder 3 days" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-[12px] text-muted-foreground", children: "Expected ₹2,600/q · 87% model confidence · Risk LOW" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex items-end gap-1.5", children: [45, 58, 52, 68, 74, 71, 82].map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-t gradient-ai opacity-85", style: {
                  height: `${h}px`
                } }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[8px] text-muted-foreground", children: [
                  "+",
                  i + 1,
                  "d"
                ] })
              ] }, i)) })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "platform", className: "border-b border-border bg-card/50 px-5 py-12 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground", children: "Platform at a glance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-2 gap-6 md:grid-cols-4", children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center md:text-left", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-bold tracking-tight text-primary md:text-4xl", children: s.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-[13px] font-semibold", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: s.sub })
      ] }, s.label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "features", className: "px-5 py-20 md:px-6 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp, className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold tracking-tight md:text-4xl", children: "One console for the full sell decision" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-[15px] text-muted-foreground", children: "From mandi discovery to forecast, risk, and export — every module runs on the same live datasets." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: FEATURES.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp, transition: {
        duration: 0.45,
        delay: i * 0.04
      }, className: "group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/25 hover:shadow-elevated", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[9px] font-bold uppercase tracking-wider", children: f.tag })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-[16px] font-semibold", children: f.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[13px] leading-relaxed text-muted-foreground", children: f.desc })
      ] }, f.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "data", className: "border-y border-border bg-muted/25 px-5 py-20 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-12 lg:grid-cols-2 lg:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "mb-4 border-primary/30 text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "mr-1 h-3 w-3" }),
          " Data pipeline"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold tracking-tight md:text-4xl", children: "Built on real Indian agriculture data" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[15px] leading-relaxed text-muted-foreground", children: "Forecasts and recommendations are grounded in Agmarknet mandi prices, state production records, and historical weather — not synthetic demos. Data quality is surfaced in-app with ingestion status and row counts." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "mt-6 gap-2", variant: "outline", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/dashboard", children: [
          "Inspect live datasets ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartLine, { className: "h-4 w-4" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { ...fadeUp, className: "space-y-3", children: DATA_SOURCES.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(d.icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[14px] font-semibold", children: d.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] text-muted-foreground", children: d.detail })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "ml-auto h-4 w-4 shrink-0 text-primary" })
      ] }, d.name)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "use-cases", className: "px-5 py-20 md:px-6 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp, className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold tracking-tight md:text-4xl", children: "Who it's for" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-3 max-w-xl text-muted-foreground", children: "Designed for teams that move volume through mandis and need a shared source of market truth." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-5 md:grid-cols-3", children: USE_CASES.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp, transition: {
        delay: i * 0.06
      }, className: "rounded-2xl border border-border bg-card p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-10 w-10 place-items-center rounded-lg bg-muted text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(u.icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-[15px] font-semibold leading-snug", children: u.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[13px] leading-relaxed text-muted-foreground", children: u.desc })
      ] }, u.role)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-16 md:px-6 md:py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { ...fadeUp, className: "relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-primary/20 gradient-ai p-10 text-center text-white shadow-glow-green md:p-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_0%,white,transparent_50%)]", "aria-hidden": true }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold tracking-tight md:text-4xl", children: "Access your operations console" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-3 max-w-lg text-[15px] text-white/85", children: "Sign in with your organisation credentials to open markets, forecasts, risk, and AI advisor modules." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", className: "h-11 bg-white px-7 text-primary hover:bg-white/92", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", children: "Sign in" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "lg", variant: "outline", className: "h-11 border-white/35 bg-white/10 px-7 text-white hover:bg-white/18 hover:text-white", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", children: "Browse dashboard" }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "border-t border-border bg-card/40 px-5 py-12 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 md:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "inline-flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { size: "sm" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[14px] font-bold", children: "SmartAg Ops" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-sm text-[13px] leading-relaxed text-muted-foreground", children: "AI-powered mandi intelligence for farmers, FPOs, and agri operations teams across India." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-3 space-y-2 text-[13px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", className: "text-muted-foreground hover:text-foreground", children: "Dashboard" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/market", className: "text-muted-foreground hover:text-foreground", children: "Market Intel" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/forecast", className: "text-muted-foreground hover:text-foreground", children: "Price Forecast" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/advisor", className: "text-muted-foreground hover:text-foreground", children: "AI Advisor" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: "Account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-3 space-y-2 text-[13px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/auth", className: "text-muted-foreground hover:text-foreground", children: "Sign in" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reports", className: "text-muted-foreground hover:text-foreground", children: "Reports" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/settings", className: "text-muted-foreground hover:text-foreground", children: "Settings" }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-[12px] text-muted-foreground sm:flex-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "© 2026 SmartAg Ops · Mandi intelligence platform" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Agmarknet · Production · Weather datasets" })
      ] })
    ] }) })
  ] });
}
export {
  LandingPage as component
};
