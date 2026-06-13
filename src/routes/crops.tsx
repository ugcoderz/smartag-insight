import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Sprout, Droplets, ThermometerSun, Wind } from "lucide-react";
import { AppShell } from "@/components/shell";
import { KpiCard, SectionCard } from "@/components/primitives";
import { seasonTrend, supplyDemand } from "@/lib/mock-data";

export const Route = createFileRoute("/crops")({
  head: () => ({ meta: [{ title: "Crop Analytics · SmartAg" }] }),
  component: CropsPage,
});

function CropsPage() {
  return (
    <AppShell title="Crop Analytics" subtitle="Crop-level intelligence across supply, demand & health">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Crop" value="Tomato" hint="Hybrid — Heem Sohna" icon={<Sprout className="h-4 w-4" />} />
        <KpiCard label="Season" value="Summer 2026" hint="Week 11 of 18" icon={<ThermometerSun className="h-4 w-4" />} accent="amber" />
        <KpiCard label="Demand" value="High" delta={{ value: "+8.2%", up: true }} icon={<Wind className="h-4 w-4" />} accent="ai" />
        <KpiCard label="Crop Health Index" value="92 / 100" hint="Above 4-yr avg" icon={<Droplets className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <SectionCard title="Supply trend" description="Daily arrivals (tonnes)" className="xl:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={supplyDemand} margin={{ left: -20 }}>
                <defs>
                  <linearGradient id="cs1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Area type="monotone" dataKey="supply" stroke="oklch(0.55 0.16 150)" strokeWidth={2} fill="url(#cs1)" />
                <Area type="monotone" dataKey="demand" stroke="oklch(0.6 0.18 250)" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Market pressure" description="Composite index 0–100">
          <div className="space-y-4">
            <Pressure label="Inflow pressure" value={62} />
            <Pressure label="Demand pull" value={78} />
            <Pressure label="Spoilage risk" value={28} />
            <Pressure label="Transport cost" value={44} />
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Monthly price movement" description="Seasonality reference" className="mt-6">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={seasonTrend} margin={{ left: -10 }}>
              <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
              <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
              <Tooltip contentStyle={{ borderRadius: 10 }} />
              <Line type="monotone" dataKey="price" stroke="oklch(0.6 0.18 250)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>
    </AppShell>
  );
}

function Pressure({ label, value }: { label: string; value: number }) {
  const color = value > 70 ? "bg-destructive" : value > 50 ? "bg-[oklch(0.75_0.16_75)]" : "bg-primary";
  return (
    <div>
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold">{value}</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
