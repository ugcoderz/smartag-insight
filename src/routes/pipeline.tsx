import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Activity, Database, Cpu } from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard } from "@/components/primitives";

export const Route = createFileRoute("/pipeline")({
  head: () => ({ meta: [{ title: "Data Pipeline · SmartAg" }] }),
  component: PipelinePage,
});

const services = [
  { name: "Data Ingestion", status: "Active", icon: Database, latency: "120 ms", throughput: "8.4k ev/s" },
  { name: "Validation", status: "Passed", icon: CheckCircle2, latency: "32 ms", throughput: "99.2%" },
  { name: "Forecast Engine", status: "Running", icon: Cpu, latency: "1.8 s", throughput: "12 models" },
  { name: "Decision Engine", status: "Online", icon: Activity, latency: "240 ms", throughput: "98% SLA" },
];

const apis = [
  { name: "Mandi Prices API", status: "Healthy", uptime: "99.98%", lastError: "—" },
  { name: "IMD Weather Feed", status: "Healthy", uptime: "99.92%", lastError: "—" },
  { name: "Logistics Tracker", status: "Degraded", uptime: "98.41%", lastError: "Timeout · 4m ago" },
  { name: "Internal Lake S3", status: "Healthy", uptime: "100%", lastError: "—" },
];

function PipelinePage() {
  return (
    <AppShell title="Data Pipeline" subtitle="Ingestion, validation and inference health">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {services.map((s) => (
          <div key={s.name} className="rounded-xl border border-border bg-card p-5 shadow-elevated">
            <div className="flex items-center justify-between">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary"><s.icon className="h-4 w-4" /></div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> {s.status}
              </span>
            </div>
            <div className="mt-3 text-sm font-semibold">{s.name}</div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md bg-muted/40 p-2"><div className="text-muted-foreground">Latency</div><div className="font-medium">{s.latency}</div></div>
              <div className="rounded-md bg-muted/40 p-2"><div className="text-muted-foreground">Throughput</div><div className="font-medium">{s.throughput}</div></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6 shadow-elevated xl:col-span-1">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Data quality</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-4xl font-semibold">94%</span>
            <span className="text-xs text-primary font-medium">+0.6% w/w</span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full gradient-ai" style={{ width: "94%" }} />
          </div>
          <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
            <div className="flex justify-between"><span>Completeness</span><span className="font-medium text-foreground">98%</span></div>
            <div className="flex justify-between"><span>Freshness</span><span className="font-medium text-foreground">2 min ago</span></div>
            <div className="flex justify-between"><span>Consistency</span><span className="font-medium text-foreground">91%</span></div>
          </div>
        </div>

        <SectionCard title="API health" description="External & internal endpoints" className="xl:col-span-2">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border [&>th]:py-2 [&>th]:px-2"><th>Endpoint</th><th>Status</th><th>Uptime</th><th>Last error</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {apis.map((a) => (
                <tr key={a.name}>
                  <td className="px-2 py-3 font-medium">{a.name}</td>
                  <td className="px-2 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${a.status === "Healthy" ? "bg-primary/10 text-primary" : "bg-[oklch(0.75_0.16_75)]/15 text-[oklch(0.5_0.16_75)]"}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {a.status}
                    </span>
                  </td>
                  <td className="px-2 py-3 text-muted-foreground">{a.uptime}</td>
                  <td className="px-2 py-3 text-muted-foreground">{a.lastError}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>
    </AppShell>
  );
}
