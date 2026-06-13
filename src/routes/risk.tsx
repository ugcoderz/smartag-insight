import { createFileRoute } from "@tanstack/react-router";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Cloud, Truck, TrendingDown } from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard, RiskBadge, InsightRow } from "@/components/primitives";
import { risks, riskTimeline } from "@/lib/mock-data";

export const Route = createFileRoute("/risk")({
  head: () => ({ meta: [{ title: "Risk Center · SmartAg" }] }),
  component: RiskPage,
});

const ICON = { "Price Volatility": TrendingDown, "Arrival Shock": AlertTriangle, "Weather Risk": Cloud, "Transport Risk": Truck };

function RiskPage() {
  return (
    <AppShell title="Risk Center" subtitle="Mission-control view of price, supply, weather and logistics risk">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {risks.map((r) => {
          const Icon = ICON[r.name as keyof typeof ICON] ?? AlertTriangle;
          const color = r.level === "Low" ? "text-primary" : r.level === "Medium" ? "text-[oklch(0.55_0.16_75)]" : "text-destructive";
          return (
            <div key={r.name} className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-elevated">
              <div className="flex items-center justify-between">
                <div className={`grid h-9 w-9 place-items-center rounded-lg bg-muted ${color}`}><Icon className="h-4 w-4" /></div>
                <RiskBadge level={r.level} />
              </div>
              <div className="mt-3 text-sm text-muted-foreground">{r.name}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{r.value}<span className="text-sm text-muted-foreground">/100</span></div>
              <div className="mt-2 text-xs text-muted-foreground">7d Δ <span className="font-medium text-foreground">{r.delta}</span></div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className={`h-full ${r.level === "High" ? "bg-destructive" : r.level === "Medium" ? "bg-[oklch(0.75_0.16_75)]" : "bg-primary"}`} style={{ width: `${r.value}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <SectionCard title="Risk timeline" description="Last 7 days · composite indices" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskTimeline} margin={{ left: -10 }}>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Line dataKey="price" stroke="oklch(0.6 0.18 250)" strokeWidth={2} dot={false} />
                <Line dataKey="arrival" stroke="oklch(0.6 0.22 27)" strokeWidth={2} dot={false} />
                <Line dataKey="weather" stroke="oklch(0.55 0.16 150)" strokeWidth={2} dot={false} />
                <Line dataKey="transport" stroke="oklch(0.65 0.16 75)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="AI explanation" description="Why risk rose this week">
          <ul className="space-y-2.5">
            <InsightRow text="Arrival volume increased 35% in nearby mandis" />
            <InsightRow text="Heavy rainfall expected on Day +2 corridor" />
            <InsightRow text="Adjacent markets showing declining prices" />
            <InsightRow text="Fuel index up 4% — transport cost pressure rising" />
          </ul>
          <div className="mt-5 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-destructive">Action</div>
            <p className="mt-1 text-muted-foreground">Reduce held inventory by 20% in next 48h to avoid arrival-shock exposure.</p>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
