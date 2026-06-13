import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  hint,
  delta,
  icon,
  accent = "primary",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  delta?: { value: string; up?: boolean };
  icon?: ReactNode;
  accent?: "primary" | "ai" | "amber" | "danger";
}) {
  const ring = {
    primary: "from-primary/15 to-primary/0 text-primary",
    ai: "from-[oklch(0.6_0.18_250)]/15 to-transparent text-[oklch(0.55_0.18_250)]",
    amber: "from-[oklch(0.75_0.16_75)]/20 to-transparent text-[oklch(0.55_0.16_75)]",
    danger: "from-destructive/15 to-transparent text-destructive",
  }[accent];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-elevated"
    >
      <div className={cn("pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-60 blur-2xl", ring)} />
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
        {icon && <div className={cn("grid h-8 w-8 place-items-center rounded-lg bg-muted", ring.split(" ").pop())}>{icon}</div>}
      </div>
      <div className="mt-3 font-display text-2xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 flex items-center gap-2 text-xs">
        {hint && <span className="text-muted-foreground">{hint}</span>}
        {delta && (
          <span className={cn("inline-flex items-center gap-0.5 font-medium", delta.up ? "text-[oklch(0.55_0.16_150)]" : "text-destructive")}>
            {delta.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta.value}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function RiskBadge({ level }: { level: string }) {
  const map: Record<string, string> = {
    Low: "bg-[oklch(0.65_0.17_150)]/10 text-[oklch(0.45_0.17_150)] border-[oklch(0.65_0.17_150)]/30",
    LOW: "bg-[oklch(0.65_0.17_150)]/10 text-[oklch(0.45_0.17_150)] border-[oklch(0.65_0.17_150)]/30",
    Medium: "bg-[oklch(0.75_0.16_75)]/15 text-[oklch(0.5_0.16_75)] border-[oklch(0.75_0.16_75)]/40",
    High: "bg-destructive/10 text-destructive border-destructive/30",
    HIGH: "bg-destructive/10 text-destructive border-destructive/30",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide", map[level] ?? map.Medium)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

export function SectionCard({ title, description, action, children, className }: { title?: string; description?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-card shadow-elevated", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="min-w-0">
            {title && <h3 className="truncate text-sm font-semibold tracking-tight">{title}</h3>}
            {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

export function InsightRow({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-sm">
      <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
      <span className="text-muted-foreground">{text}</span>
    </li>
  );
}
