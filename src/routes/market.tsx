import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { AppShell } from "@/components/shell";
import { RiskBadge, SectionCard } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { markets } from "@/lib/mock-data";

export const Route = createFileRoute("/market")({
  head: () => ({ meta: [{ title: "Market Intelligence · SmartAg" }] }),
  component: MarketPage,
});

function MarketPage() {
  const [q, setQ] = useState("");
  const filtered = markets.filter((m) => m.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <AppShell title="Market Intelligence" subtitle="Compare mandis intelligently across pricing, demand and risk.">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search markets…" className="pl-9" />
        </div>
        <Select defaultValue="tomato"><SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="tomato">Tomato</SelectItem><SelectItem value="onion">Onion</SelectItem><SelectItem value="potato">Potato</SelectItem></SelectContent>
        </Select>
        <Select defaultValue="madurai"><SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="madurai">Madurai</SelectItem><SelectItem value="trichy">Trichy</SelectItem></SelectContent>
        </Select>
        <Button variant="outline">Filters</Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Market comparison" description={`${filtered.length} markets · sortable by AI score`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr className="[&>th]:py-2 [&>th]:px-2 border-b border-border">
                  <th>Market</th><th>Distance</th><th>Price</th><th>7-Day</th><th>Demand</th><th>Risk</th><th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((m) => (
                  <tr key={m.name} className="hover:bg-muted/40 transition-colors">
                    <td className="px-2 py-3 font-medium">{m.name}</td>
                    <td className="px-2 py-3 text-muted-foreground">{m.distance} km</td>
                    <td className="px-2 py-3 font-semibold">₹{m.price}</td>
                    <td className={`px-2 py-3 font-medium ${m.forecast >= 0 ? "text-primary" : "text-destructive"}`}>{m.forecast >= 0 ? "+" : ""}{m.forecast}%</td>
                    <td className="px-2 py-3">{m.demand}</td>
                    <td className="px-2 py-3"><RiskBadge level={m.risk} /></td>
                    <td className="px-2 py-3 text-right">
                      {m.recommendation === "BEST"
                        ? <Badge className="gradient-ai border-0 text-white">BEST</Badge>
                        : <Badge variant="outline">{m.recommendation}</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Market locations" description="Price intensity & risk markers">
          <div className="relative h-[420px] overflow-hidden rounded-lg border border-border bg-[oklch(0.97_0.02_150)]">
            <div className="absolute inset-0 [background-image:linear-gradient(oklch(0.9_0.02_150)_1px,transparent_1px),linear-gradient(90deg,oklch(0.9_0.02_150)_1px,transparent_1px)] [background-size:32px_32px] opacity-60" />
            {markets.map((m, i) => {
              const positions = [
                { top: "20%", left: "70%" },
                { top: "55%", left: "30%" },
                { top: "75%", left: "55%" },
                { top: "35%", left: "45%" },
                { top: "62%", left: "78%" },
                { top: "45%", left: "20%" },
              ];
              const p = positions[i] ?? positions[0];
              const color = m.risk === "Low" ? "bg-primary" : m.risk === "Medium" ? "bg-[oklch(0.75_0.16_75)]" : "bg-destructive";
              return (
                <div key={m.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={p}>
                  <div className={`relative grid h-8 w-8 place-items-center rounded-full ${color} text-white shadow-elevated`}>
                    <MapPin className="h-4 w-4" />
                    <span className={`absolute inset-0 rounded-full ${color} opacity-40 animate-ping`} />
                  </div>
                  <div className="absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-card px-2 py-1 text-[11px] shadow-elevated border border-border">
                    {m.name} · ₹{m.price}
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
