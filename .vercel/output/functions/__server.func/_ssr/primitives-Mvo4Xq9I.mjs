import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as cn } from "./brand-logo-CXTPUTDv.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { t as ArrowUpRight, u as ArrowDownRight } from "../_libs/lucide-react.mjs";
function KpiCard({
  label,
  value,
  hint,
  delta,
  icon,
  accent = "neutral"
}) {
  const accentStyles = {
    neutral: { bar: "bg-border", icon: "bg-muted text-muted-foreground", glow: "" },
    green: { bar: "bg-[oklch(0.29_0.088_158)]", icon: "bg-[oklch(0.29_0.088_158)]/10 text-[oklch(0.29_0.088_158)]", glow: "shadow-[0_0_0_1px_oklch(0.29_0.088_158)/12]" },
    blue: { bar: "bg-[oklch(0.505_0.205_258)]", icon: "bg-[oklch(0.505_0.205_258)]/10 text-[oklch(0.505_0.205_258)]", glow: "shadow-[0_0_0_1px_oklch(0.505_0.205_258)/12]" },
    amber: { bar: "bg-[oklch(0.698_0.154_66)]", icon: "bg-[oklch(0.698_0.154_66)]/10  text-[oklch(0.55_0.15_66)]", glow: "shadow-[0_0_0_1px_oklch(0.698_0.154_66)/12]" },
    red: { bar: "bg-destructive", icon: "bg-destructive/10 text-destructive", glow: "shadow-[0_0_0_1px_oklch(0.522_0.222_27)/12]" }
  }[accent];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      whileHover: { y: -2 },
      transition: { type: "spring", stiffness: 420, damping: 28 },
      className: cn(
        "group relative overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-elevated",
        accentStyles.glow
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("absolute inset-x-0 top-0 h-0.5 transition-opacity opacity-70 group-hover:opacity-100", accentStyles.bar) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground/80", children: label }),
            icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("grid h-7 w-7 shrink-0 place-items-center rounded-md text-[13px]", accentStyles.icon), children: icon })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5 font-display text-2xl font-bold tracking-tight tabnum", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex flex-wrap items-center gap-2", children: [
            hint && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: hint }),
            delta && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: cn(
                  "inline-flex items-center gap-0.5 text-[11px] font-semibold tabnum",
                  delta.up ? "text-[oklch(0.518_0.174_158)]" : "text-destructive"
                ),
                children: [
                  delta.up ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownRight, { className: "h-3 w-3" }),
                  delta.value
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function RiskBadge({ level }) {
  const styles = {
    Low: "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.33_0.12_158)] border-[oklch(0.518_0.174_158)]/25",
    LOW: "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.33_0.12_158)] border-[oklch(0.518_0.174_158)]/25",
    Medium: "bg-[oklch(0.698_0.154_66)]/12  text-[oklch(0.48_0.14_66)]  border-[oklch(0.698_0.154_66)]/30",
    High: "bg-destructive/10 text-destructive border-destructive/25",
    HIGH: "bg-destructive/10 text-destructive border-destructive/25"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: cn(
    "inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]",
    styles[level] ?? styles.Medium
  ), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-current" }),
    level
  ] });
}
function SectionCard({
  title,
  description,
  action,
  accent,
  children,
  className
}) {
  const accentClass = accent ? { green: "card-accent-green", blue: "card-accent-blue", amber: "card-accent-amber", red: "card-accent-red" }[accent] : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("overflow-hidden rounded-lg border border-border bg-card shadow-card", accentClass, className), children: [
    (title || action) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        title && /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "truncate text-[13px] font-semibold tracking-tight", children: title }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[11px] text-muted-foreground", children: description })
      ] }),
      action && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: action })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5", children })
  ] });
}
function InsightRow({ text, variant = "default" }) {
  const dot = {
    default: "bg-[oklch(0.29_0.088_158)]",
    amber: "bg-[oklch(0.698_0.154_66)]",
    blue: "bg-[oklch(0.505_0.205_258)]"
  }[variant];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-[13px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("mt-[5px] inline-block h-1.5 w-1.5 shrink-0 rounded-full", dot) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-relaxed text-muted-foreground", children: text })
  ] });
}
function StatChip({ label, value, delta }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-muted/40 px-3 py-2.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex items-baseline gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-[15px] font-bold tabnum", children: value }),
      delta && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-[oklch(0.518_0.174_158)]", children: delta })
    ] })
  ] });
}
function StatusDot({ label, status }) {
  const colors = {
    active: "bg-[oklch(0.518_0.174_158)]",
    warning: "bg-[oklch(0.698_0.154_66)]",
    error: "bg-destructive",
    idle: "bg-muted-foreground"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2 text-[13px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("h-1.5 w-1.5 rounded-full animate-pulse", colors[status]) }),
      status.charAt(0).toUpperCase() + status.slice(1)
    ] })
  ] });
}
export {
  InsightRow as I,
  KpiCard as K,
  RiskBadge as R,
  SectionCard as S,
  StatusDot as a,
  StatChip as b
};
