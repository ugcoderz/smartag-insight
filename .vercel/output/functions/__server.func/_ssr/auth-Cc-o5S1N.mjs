import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as BrandLogo, B as Button } from "./brand-logo-CXTPUTDv.mjs";
import { I as Input } from "./input-CwGWuYtA.mjs";
import { L as Label } from "./label-8-Q3kg8q.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { s as ArrowRight, p as Sparkles, v as ChartColumn, r as ShieldCheck, h as TrendingUp } from "../_libs/lucide-react.mjs";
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
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function AuthPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid min-h-screen bg-background lg:grid-cols-[1fr_1.1fr]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-between px-8 py-10 sm:px-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BrandLogo, { size: "sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] font-bold tracking-tight", children: "SmartAg Ops" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground", children: "AI Command Center" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-full max-w-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 8
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 0.3
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-[28px] font-bold tracking-tight", children: "Sign in" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-[13px] text-muted-foreground", children: "Access your operations console and AI intelligence layer." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "mt-8 space-y-3.5", onSubmit: (e) => {
          e.preventDefault();
          window.location.href = "/dashboard";
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: "Work email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "email", placeholder: "operator@smartag.io", defaultValue: "operator@smartag.io", className: "h-9 text-[13px]" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: "Password" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "text-[11px] font-medium text-[oklch(0.29_0.088_158)] hover:underline", children: "Forgot?" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "password", placeholder: "••••••••", defaultValue: "demo1234", className: "h-9 text-[13px]" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", className: "w-full h-9 gradient-ai text-white text-[13px] font-semibold", children: [
            "Sign in ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 h-3.5 w-3.5" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-full border-t border-border" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-background px-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground/60", children: "or continue with" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", className: "w-full h-9 text-[13px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "mr-2 h-4 w-4", viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#4285F4", d: "M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.22-4.74 3.22-8.32z" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#34A853", d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#FBBC05", d: "M5.84 14.1A6.99 6.99 0 0 1 5.47 12c0-.73.13-1.44.36-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.94l3.66-2.84z" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { fill: "#EA4335", d: "M12 5.5c1.62 0 3.07.56 4.21 1.64l3.16-3.16C17.45 2.16 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.43 9.14 5.5 12 5.5z" })
            ] }),
            "Google SSO"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 text-center text-[12px] text-muted-foreground", children: [
          "New here?",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "font-semibold text-primary hover:underline", children: "Back to home" }),
          " · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/dashboard", className: "font-semibold text-primary hover:underline", children: "View dashboard" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-medium text-muted-foreground/60", children: "© 2026 SmartAg Ops · SOC 2 Type II · ISO 27001 · GDPR compliant" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative hidden overflow-hidden bg-[oklch(0.092_0.014_248)] lg:flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 [background-image:radial-gradient(ellipse_80%_60%_at_20%_20%,oklch(0.29_0.06_158/0.35),transparent_55%),radial-gradient(ellipse_60%_50%_at_80%_80%,oklch(0.505_0.18_258/0.25),transparent_55%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-20", style: {
        backgroundImage: "linear-gradient(oklch(1 0 0 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.07) 1px, transparent 1px)",
        backgroundSize: "32px 32px"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex w-full flex-col justify-between p-12 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3 w-3" }),
          " AI Decision Layer · v4.2"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
            opacity: 0,
            y: 12
          }, animate: {
            opacity: 1,
            y: 0
          }, transition: {
            delay: 0.15
          }, className: "glass-dark rounded-xl p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-[0.1em] text-white/40", children: "Live recommendation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 font-display text-[22px] font-bold leading-tight tracking-tight", children: [
              "Sell 70% in Chennai",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[oklch(0.29_0.088_158)]", children: "·" }),
              " ",
              "₹2,600/q"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center gap-3 text-[12px] text-white/50", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "87% confidence" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1 w-1 rounded-full bg-white/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[oklch(0.70_0.17_158)]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-current animate-pulse" }),
                " Risk LOW"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [{
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-4 w-4" }),
            label: "Forecasts",
            value: "7-day"
          }, {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }),
            label: "AI models",
            value: "12 live"
          }, {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4" }),
            label: "Uptime SLA",
            value: "99.9%"
          }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-dark rounded-xl p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/50", children: c.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-[10px] font-bold uppercase tracking-[0.08em] text-white/40", children: c.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 text-[15px] font-bold", children: c.value })
          ] }, c.label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-[30px] font-bold leading-[1.1] tracking-tight", children: [
              "Enterprise-grade intelligence for",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-ai inline bg-gradient-to-r from-[oklch(0.60_0.14_158)] to-[oklch(0.65_0.20_258)] bg-clip-text text-transparent", children: "modern agriculture" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-sm text-[13px] leading-relaxed text-white/50", children: "Forecast prices with 92% accuracy, monitor 6 mandis in real time, and execute data-driven selling decisions — all from one command center." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-1.5", children: ["#1a4a35", "#1e3a6e", "#4a3000"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-7 w-7 place-items-center rounded-full border-2 border-[oklch(0.092_0.014_248)] text-[10px] font-bold text-white", style: {
              background: c
            }, children: c[1].toUpperCase() }, c)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] text-white/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3 w-3" }),
              "Trusted by ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white/70", children: "240+ FPOs" }),
              " across India"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] text-white/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "SOC 2 certified · ISO 27001" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Platform v4.2.1" })
        ] })
      ] })
    ] })
  ] });
}
export {
  AuthPage as component
};
