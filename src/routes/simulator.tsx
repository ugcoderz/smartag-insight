import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard, RiskBadge } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/simulator")({
  head: () => ({ meta: [{ title: "Smart Selling Simulator · SmartAg" }] }),
  component: SimulatorPage,
});

function SimulatorPage() {
  const [qty, setQty] = useState(20);
  const A = { revenue: 50000, risk: "Low" as const };
  const B = { revenue: 54000, risk: "High" as const };
  const data = [
    { name: "Sell today", revenue: A.revenue * (qty / 20) },
    { name: "Wait 3 days", revenue: B.revenue * (qty / 20) },
    { name: "Split 70/30", revenue: 52800 * (qty / 20) },
  ];

  return (
    <AppShell title="Smart Selling Simulator" subtitle="Model outcomes before you commit inventory.">
      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <SectionCard title="Scenario inputs">
          <div className="space-y-4">
            <Field label="Crop"><Select defaultValue="tomato"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="tomato">Tomato</SelectItem><SelectItem value="onion">Onion</SelectItem></SelectContent></Select></Field>
            <Field label="Quantity (tonnes)"><Input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value) || 0)} /></Field>
            <Field label="Current market"><Select defaultValue="madurai"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="madurai">Madurai</SelectItem><SelectItem value="trichy">Trichy</SelectItem></SelectContent></Select></Field>
            <Field label="Selling date"><Input type="date" defaultValue="2026-06-14" /></Field>
            <Button className="w-full gradient-ai text-white">Run simulation</Button>
          </div>
        </SectionCard>

        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <ScenarioCard title="Scenario A · Sell today" revenue={A.revenue * (qty / 20)} risk={A.risk} note="Lock in current Chennai price" />
            <ScenarioCard title="Scenario B · Wait 3 days" revenue={B.revenue * (qty / 20)} risk={B.risk} note="Higher upside, weather exposure" />
          </div>

          <SectionCard title="Comparison" description="Projected revenue across strategies">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ left: -10 }}>
                  <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                  <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                  <Tooltip contentStyle={{ borderRadius: 10 }} />
                  <Bar dataKey="revenue" radius={[8, 8, 0, 0]} fill="oklch(0.55 0.16 150)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 shadow-elevated">
            <div className="absolute inset-x-0 top-0 h-1 gradient-ai" />
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg gradient-ai text-white"><Sparkles className="h-4 w-4" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">AI Decision</div>
                <div className="mt-1 font-display text-xl font-semibold">Split selling strategy recommended</div>
                <p className="mt-1 text-sm text-muted-foreground">Sell 70% in Chennai today to lock revenue, hold 30% for Day +3 upside. Expected blended revenue ₹52,800 with low downside.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label className="text-xs">{label}</Label>{children}</div>;
}

function ScenarioCard({ title, revenue, risk, note }: { title: string; revenue: number; risk: "Low" | "High"; note: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-elevated">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">{title}</div>
        <RiskBadge level={risk} />
      </div>
      <div className="mt-3 font-display text-2xl font-semibold">₹{revenue.toLocaleString("en-IN")}</div>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  );
}
