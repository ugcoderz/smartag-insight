import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download, FileText } from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { reports, seasonTrend, riskTimeline } from "@/lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports · SmartAg" }] }),
  component: ReportsPage,
});

function ReportsPage() {
  return (
    <AppShell title="Reports" subtitle="Downloadable analytics, audit-ready exports">
      <SectionCard title="Available reports">
        <div className="divide-y divide-border">
          {reports.map((r) => (
            <div key={r.name} className="flex items-center justify-between gap-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><FileText className="h-4 w-4" /></div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.type} · Generated {r.date} · {r.size}</div>
                </div>
              </div>
              <Button variant="outline" size="sm"><Download className="mr-1 h-3.5 w-3.5" /> PDF</Button>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <SectionCard title="Revenue trend" className="xl:col-span-2">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={seasonTrend} margin={{ left: -20 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Area type="monotone" dataKey="price" stroke="oklch(0.55 0.16 150)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Risk trend">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={riskTimeline} margin={{ left: -20 }}>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <Tooltip contentStyle={{ borderRadius: 10 }} />
                <Line dataKey="price" stroke="oklch(0.6 0.18 250)" strokeWidth={2} dot={false} />
                <Line dataKey="arrival" stroke="oklch(0.6 0.22 27)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
