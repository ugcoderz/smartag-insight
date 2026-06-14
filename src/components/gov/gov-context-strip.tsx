import { Building2, MapPin, ShieldAlert, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function GovContextStrip({ badge }: { badge?: string }) {
  return (
    <div className="mb-4 rounded-xl border border-primary/15 bg-primary/5 px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[12px] font-semibold text-foreground">Tamil Nadu · Government Intelligence Node</div>
            <div className="text-[11px] text-muted-foreground">
              Aggregated view across monitored APMCs, arrivals, and risk indices
            </div>
          </div>
        </div>
        {badge && (
          <Badge variant="outline" className="border-primary/30 text-primary text-[10px] font-bold">
            {badge}
          </Badge>
        )}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {[
          { icon: MapPin, label: "Markets live", value: "245" },
          { icon: TrendingUp, label: "Supply stability", value: "87%" },
          { icon: ShieldAlert, label: "Active alerts", value: "5 high" },
        ].map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-3 py-2"
          >
            <s.icon className="h-3.5 w-3.5 shrink-0 text-primary" />
            <div>
              <div className="text-[10px] font-medium text-muted-foreground">{s.label}</div>
              <div className="text-[13px] font-bold tabnum">{s.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
