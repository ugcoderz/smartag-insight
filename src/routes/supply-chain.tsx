import { createFileRoute } from "@tanstack/react-router";
import { Truck, Clock, AlertCircle, Warehouse } from "lucide-react";
import { AppShell } from "@/components/shell";
import { KpiCard, SectionCard } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import { shipments } from "@/lib/mock-data";

export const Route = createFileRoute("/supply-chain")({
  head: () => ({ meta: [{ title: "Supply Chain · SmartAg" }] }),
  component: SupplyChainPage,
});

function SupplyChainPage() {
  return (
    <AppShell title="Supply Chain Monitor" subtitle="Logistics, transit and storage across your network">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active shipments" value="12" hint="3 corridors" icon={<Truck className="h-4 w-4" />} />
        <KpiCard label="On-time rate" value="92%" delta={{ value: "+1.2%", up: true }} icon={<Clock className="h-4 w-4" />} accent="ai" />
        <KpiCard label="Market congestion" value="Moderate" hint="Chennai inbound" icon={<AlertCircle className="h-4 w-4" />} accent="amber" />
        <KpiCard label="Storage utilisation" value="78%" hint="Madurai cold room" icon={<Warehouse className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <SectionCard title="Vehicle tracking" description="Live shipment cards">
          <div className="space-y-3">
            {shipments.map((s) => {
              const delayed = s.status === "Delayed";
              return (
                <div key={s.id} className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">{s.route}</div>
                    <Badge variant="outline" className={delayed ? "border-destructive/40 text-destructive" : "border-primary/40 text-primary"}>{s.status}</Badge>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-3 text-xs">
                    <Stat label="Shipment" value={s.id} />
                    <Stat label="ETA" value={s.eta} />
                    <Stat label="Load" value={s.load} />
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>Delay probability</span><span className="font-semibold text-foreground">{s.delayProb}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-background">
                      <div className={`h-full ${s.delayProb > 40 ? "bg-destructive" : s.delayProb > 20 ? "bg-[oklch(0.75_0.16_75)]" : "bg-primary"}`} style={{ width: `${s.delayProb}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard title="Storage capacity" description="Cold storage & warehouses">
          <div className="space-y-4">
            {[
              { name: "Madurai Cold Room A", used: 78 },
              { name: "Madurai Cold Room B", used: 52 },
              { name: "Chennai Hub", used: 91 },
              { name: "Trichy Buffer", used: 34 },
            ].map((w) => (
              <div key={w.name}>
                <div className="flex justify-between text-sm">
                  <span>{w.name}</span><span className="font-semibold">{w.used}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                  <div className={`h-full ${w.used > 85 ? "bg-destructive" : w.used > 70 ? "bg-[oklch(0.75_0.16_75)]" : "bg-primary"}`} style={{ width: `${w.used}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-background p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-medium">{value}</div>
    </div>
  );
}
