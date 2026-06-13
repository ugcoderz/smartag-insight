import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Sprout, Store, Wallet, Sparkles, ShieldCheck, TrendingUp, MapPin, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/shell";
import { KpiCard, RiskBadge, SectionCard, InsightRow } from "@/components/primitives";
import { kpis, priceForecast, markets } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard · SmartAg Ops Advisor" }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell
      title="Welcome back, Operator"
      subtitle="Monitor crop markets, forecast prices, and manage supply risks"
      actions={
        <>
          <Button variant="outline" size="sm">Export</Button>
          <Button size="sm" className="gradient-ai text-white">New analysis</Button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Current Crop" value={kpis.crop} hint={kpis.location} icon={<Sprout className="h-4 w-4" />} />
        <KpiCard label="Recommended Market" value={kpis.recommendedMarket.split(" ")[0]} hint={`₹${kpis.expectedPrice}/quintal`} icon={<Store className="h-4 w-4" />} accent="ai" />
        <KpiCard label="Expected Profit" value={`₹${kpis.expectedProfit.toLocaleString("en-IN")}`} delta={{ value: "+12.4%", up: true }} icon={<Wallet className="h-4 w-4" />} />
        <KpiCard label="AI Confidence" value={`${kpis.confidence}%`} hint="Ensemble of 12 models" icon={<Sparkles className="h-4 w-4" />} accent="ai" />
        <KpiCard label="Risk Level" value={<RiskBadge level={kpis.risk} />} hint="Stable next 48h" icon={<ShieldCheck className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="xl:col-span-2 relative overflow-hidden rounded-xl border border-border bg-card shadow-elevated"
        >
          <div className="absolute inset-x-0 top-0 h-1 gradient-ai" />
          <div className="grid gap-6 p-6 md:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="flex items-center gap-2">
                <Badge className="gradient-ai text-white border-0"><Sparkles className="mr-1 h-3 w-3" /> Today's AI Recommendation</Badge>
                <span className="text-xs text-muted-foreground">Updated 2 min ago</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-tight">
                Sell <span className="text-gradient-ai">70%</span> of tomato today in <span className="text-gradient-ai">Chennai</span>, hold 30% for 2 days.
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <Metric label="Market" value="Chennai Koyambedu" />
                <Metric label="Expected Revenue" value="₹52,000" />
                <Metric label="Confidence" value="87%" />
              </div>
              <ul className="mt-5 space-y-2">
                <InsightRow text="Price trend increasing — +4.2% w/w in Chennai mandi" />
                <InsightRow text="Demand index strong — wholesalers reporting 18% higher offtake" />
                <InsightRow text="Arrival volume decreasing — 12% lower than 4-week avg" />
                <InsightRow text="Weather risk acceptable — no rainfall alerts on transport corridor" />
              </ul>
              <div className="mt-6 flex gap-2">
                <Button className="gradient-ai text-white">Apply recommendation <ArrowRight className="ml-1 h-4 w-4" /></Button>
                <Button variant="outline">Run alternative scenarios</Button>
              </div>
            </div>
            <ConfidenceGauge value={87} />
          </div>
        </motion.div>

        <SectionCard title="7-Day Price Forecast" description="Tomato · Chennai Koyambedu" className="xl:col-span-1">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={priceForecast.slice(6)} margin={{ left: -20, right: 5, top: 5, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="oklch(0.55 0.16 150)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="oklch(0.92 0.01 150)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" />
                <YAxis tick={{ fontSize: 11 }} stroke="oklch(0.6 0.02 160)" domain={["dataMin - 50", "dataMax + 50"]} />
                <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid oklch(0.92 0.01 150)" }} />
                <Area type="monotone" dataKey="upper" stroke="none" fill="oklch(0.6 0.18 250)" fillOpacity={0.06} />
                <Area type="monotone" dataKey="predicted" stroke="oklch(0.55 0.16 150)" strokeWidth={2.5} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>Confidence band 92%</span>
            <span className="inline-flex items-center gap-1 text-primary font-medium"><TrendingUp className="h-3 w-3" /> +3.1% vs today</span>
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <SectionCard title="Top Markets Right Now" description="Ranked by net expected revenue" className="xl:col-span-2"
          action={<Button variant="ghost" size="sm">View all <ArrowRight className="ml-1 h-3 w-3" /></Button>}>
          <div className="divide-y divide-border">
            {markets.slice(0, 4).map((m, i) => (
              <div key={m.name} className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 py-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-muted text-xs font-semibold">{i + 1}</div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium">{m.name}
                    {m.recommendation === "BEST" && <Badge className="gradient-ai border-0 text-white">BEST</Badge>}
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {m.distance} km</span>
                    <span>Demand · {m.demand}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-sm font-semibold">₹{m.price}</div>
                  <div className={`text-xs ${m.forecast >= 0 ? "text-primary" : "text-destructive"}`}>{m.forecast >= 0 ? "+" : ""}{m.forecast}% / 7d</div>
                </div>
                <RiskBadge level={m.risk} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Operational Pulse" description="System & data pipeline">
          <div className="space-y-3">
            <PulseRow label="Ingestion" value="Active" />
            <PulseRow label="Validation" value="Passed" />
            <PulseRow label="Forecast Engine" value="Running" />
            <PulseRow label="Decision Engine" value="Online" />
            <div className="mt-4 rounded-lg border border-border bg-muted/40 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Data quality</span>
                <span className="font-semibold">94%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
                <div className="h-full gradient-ai" style={{ width: "94%" }} />
              </div>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  );
}

function PulseRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="inline-flex items-center gap-1.5 font-medium">
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> {value}
      </span>
    </div>
  );
}

function ConfidenceGauge({ value }: { value: number }) {
  const r = 64;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="grid place-items-center">
      <div className="relative">
        <svg width="180" height="180" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r={r} stroke="oklch(0.92 0.01 150)" strokeWidth="14" fill="none" />
          <motion.circle
            cx="90" cy="90" r={r} stroke="url(#grad)" strokeWidth="14" fill="none" strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            transform="rotate(-90 90 90)"
          />
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.55 0.16 150)" />
              <stop offset="100%" stopColor="oklch(0.6 0.18 250)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <div className="font-display text-3xl font-semibold">{value}%</div>
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">AI confidence</div>
          </div>
        </div>
      </div>
    </div>
  );
}
