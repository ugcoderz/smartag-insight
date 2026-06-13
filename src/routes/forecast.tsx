import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ComposedChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell } from "@/components/shell";
import { SectionCard, InsightRow } from "@/components/primitives";
import { priceForecast, seasonTrend, supplyDemand } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/forecast")({
  head: () => ({ meta: [{ title: "Price Forecast · SmartAg" }] }),
  component: ForecastPage,
});

function ForecastPage() {
  return (
    <AppShell title="Price Forecast Analytics" subtitle="Tomato · Chennai Koyambedu · ensemble of 12 models">
      <SectionCard
        title="7-Day Price Prediction"
        description="Historical actuals + AI predicted band"
        action={<Badge className="gradient-ai border-0 text-white">92% accuracy · last 30d</Badge>}
      >
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={priceForecast} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.6 0.18 250)" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="oklch(0.6 0.18 250)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
              <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" domain={["dataMin - 80", "dataMax + 80"]} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid oklch(0.92 0.01 150)" }} />
              <Area type="monotone" dataKey="upper" stroke="none" fill="url(#band)" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="oklch(1 0 0)" />
              <Line type="monotone" dataKey="actual" stroke="oklch(0.18 0.02 160)" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="predicted" stroke="oklch(0.55 0.16 150)" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
          <Stat label="Tomorrow" value="₹2,580" delta="+0.8%" />
          <Stat label="Day 3" value="₹2,650" delta="+3.5%" />
          <Stat label="Day 7" value="₹2,580" delta="+0.8%" />
        </div>
      </SectionCard>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <SectionCard title="Why prices will rise" description="Model attribution" className="xl:col-span-1">
          <ul className="space-y-2.5">
            <InsightRow text="Arrivals reduced by 12% vs 4-week average" />
            <InsightRow text="Wholesale demand up 18% across South India" />
            <InsightRow text="Weather impact: low — clear corridors for 5 days" />
            <InsightRow text="Competitor markets showing stable supply" />
            <InsightRow text="Festival demand window opening in 9 days" />
          </ul>
        </SectionCard>

        <SectionCard title="Seasonal trend" description="12-month rolling average" className="xl:col-span-1">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={seasonTrend} margin={{ left: -20 }}>
                <defs>
                  <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Area type="monotone" dataKey="price" stroke="oklch(0.55 0.16 150)" strokeWidth={2} fill="url(#s1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Supply vs Demand" description="Monthly index" className="xl:col-span-1">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={supplyDemand} margin={{ left: -20 }}>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Bar dataKey="supply" fill="oklch(0.55 0.16 150)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="demand" fill="oklch(0.6 0.18 250)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="font-display text-lg font-semibold">{value}</span>
        <span className="text-xs text-primary font-medium">{delta}</span>
      </div>
    </div>
  );
}
