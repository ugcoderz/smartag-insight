import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── KPI Card ─────────────────────────────────────────────────────────── */
export function KpiCard({
  label,
  value,
  hint,
  delta,
  icon,
  accent = "neutral",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  delta?: { value: string; up?: boolean };
  icon?: ReactNode;
  accent?: "neutral" | "green" | "blue" | "amber" | "red";
}) {
  const accentStyles = {
    neutral: { bar: "bg-border", icon: "bg-muted text-muted-foreground", glow: "" },
    green:   { bar: "bg-[oklch(0.29_0.088_158)]",  icon: "bg-[oklch(0.29_0.088_158)]/10 text-[oklch(0.29_0.088_158)]",  glow: "shadow-[0_0_0_1px_oklch(0.29_0.088_158)/12]" },
    blue:    { bar: "bg-[oklch(0.505_0.205_258)]", icon: "bg-[oklch(0.505_0.205_258)]/10 text-[oklch(0.505_0.205_258)]", glow: "shadow-[0_0_0_1px_oklch(0.505_0.205_258)/12]" },
    amber:   { bar: "bg-[oklch(0.698_0.154_66)]",  icon: "bg-[oklch(0.698_0.154_66)]/10  text-[oklch(0.55_0.15_66)]",    glow: "shadow-[0_0_0_1px_oklch(0.698_0.154_66)/12]" },
    red:     { bar: "bg-destructive",              icon: "bg-destructive/10 text-destructive",                            glow: "shadow-[0_0_0_1px_oklch(0.522_0.222_27)/12]" },
  }[accent];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-elevated",
        accentStyles.glow,
      )}
    >
      {/* Top accent bar */}
      <div className={cn("absolute inset-x-0 top-0 h-0.5 transition-opacity opacity-70 group-hover:opacity-100", accentStyles.bar)} />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground/80">{label}</span>
          {icon && (
            <div className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-md text-[13px]", accentStyles.icon)}>
              {icon}
            </div>
          )}
        </div>
        <div className="mt-2.5 font-display text-2xl font-bold tracking-tight tabnum">{value}</div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          {hint && <span className="text-[11px] text-muted-foreground">{hint}</span>}
          {delta && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-[11px] font-semibold tabnum",
                delta.up ? "text-[oklch(0.518_0.174_158)]" : "text-destructive",
              )}
            >
              {delta.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {delta.value}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Risk Badge ───────────────────────────────────────────────────────── */
export function RiskBadge({ level }: { level: string }) {
  const styles: Record<string, string> = {
    Low:    "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.33_0.12_158)] border-[oklch(0.518_0.174_158)]/25",
    LOW:    "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.33_0.12_158)] border-[oklch(0.518_0.174_158)]/25",
    Medium: "bg-[oklch(0.698_0.154_66)]/12  text-[oklch(0.48_0.14_66)]  border-[oklch(0.698_0.154_66)]/30",
    High:   "bg-destructive/10 text-destructive border-destructive/25",
    HIGH:   "bg-destructive/10 text-destructive border-destructive/25",
  };
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]",
      styles[level] ?? styles.Medium,
    )}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

/* ── Section Card ─────────────────────────────────────────────────────── */
export function SectionCard({
  title,
  description,
  action,
  accent,
  children,
  className,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  accent?: "green" | "blue" | "amber" | "red";
  children: ReactNode;
  className?: string;
}) {
  const accentClass = accent
    ? { green: "card-accent-green", blue: "card-accent-blue", amber: "card-accent-amber", red: "card-accent-red" }[accent]
    : undefined;

  return (
    <div className={cn("overflow-hidden rounded-lg border border-border bg-card shadow-card", accentClass, className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3.5">
          <div className="min-w-0">
            {title && (
              <h3 className="truncate text-[13px] font-semibold tracking-tight">{title}</h3>
            )}
            {description && (
              <p className="mt-0.5 text-[11px] text-muted-foreground">{description}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

/* ── Insight Row ──────────────────────────────────────────────────────── */
export function InsightRow({ text, variant = "default" }: { text: string; variant?: "default" | "amber" | "blue" }) {
  const dot = {
    default: "bg-[oklch(0.29_0.088_158)]",
    amber: "bg-[oklch(0.698_0.154_66)]",
    blue: "bg-[oklch(0.505_0.205_258)]",
  }[variant];
  return (
    <li className="flex items-start gap-2.5 text-[13px]">
      <span className={cn("mt-[5px] inline-block h-1.5 w-1.5 shrink-0 rounded-full", dot)} />
      <span className="leading-relaxed text-muted-foreground">{text}</span>
    </li>
  );
}

/* ── Stat Chip ────────────────────────────────────────────────────────── */
export function StatChip({ label, value, delta }: { label: string; value: string; delta?: string }) {
  return (
    <div className="rounded-md border border-border bg-muted/40 px-3 py-2.5">
      <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="font-display text-[15px] font-bold tabnum">{value}</span>
        {delta && <span className="text-[11px] font-semibold text-[oklch(0.518_0.174_158)]">{delta}</span>}
      </div>
    </div>
  );
}

/* ── Status Dot ───────────────────────────────────────────────────────── */
export function StatusDot({ label, status }: { label: string; status: "active" | "warning" | "error" | "idle" }) {
  const colors = {
    active:  "bg-[oklch(0.518_0.174_158)]",
    warning: "bg-[oklch(0.698_0.154_66)]",
    error:   "bg-destructive",
    idle:    "bg-muted-foreground",
  };
  return (
    <div className="flex items-center justify-between py-2 text-[13px]">
      <span className="text-muted-foreground">{label}</span>
      <span className="flex items-center gap-1.5 font-semibold">
        <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", colors[status])} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    </div>
  );
}
