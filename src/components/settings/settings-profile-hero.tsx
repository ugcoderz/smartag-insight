import { Building2, Calendar, ShieldCheck, Sprout } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ProfileHeroConfig = {
  portal: "farmer" | "gov";
  initials: string;
  name: string;
  subtitle: string;
  planBadge: string;
  memberSince: string;
  lastActive: string;
  stats: { label: string; value: string }[];
};

export function SettingsProfileHero({ profile }: { profile: ProfileHeroConfig }) {
  const isGov = profile.portal === "gov";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card shadow-card",
        isGov ? "card-accent-blue" : "card-accent-green",
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-20 opacity-90",
          isGov
            ? "bg-gradient-to-r from-primary/15 via-primary/5 to-transparent"
            : "bg-gradient-to-r from-[oklch(0.518_0.174_158)]/15 via-[oklch(0.518_0.174_158)]/5 to-transparent",
        )}
      />
      <div className="relative flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-lg font-bold text-white shadow-md",
              isGov ? "bg-primary" : "gradient-ai",
            )}
          >
            {profile.initials}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-[17px] font-bold tracking-tight">{profile.name}</h2>
              <Badge variant="outline" className="h-5 text-[9px] font-bold border-primary/30 text-primary">
                {profile.planBadge}
              </Badge>
            </div>
            <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{profile.subtitle}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Member since {profile.memberSince}
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-primary" />
                {profile.lastActive}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:min-w-[280px]">
          {profile.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-lg border border-border/80 bg-background/60 px-3 py-2 text-center backdrop-blur-sm"
            >
              <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{s.label}</div>
              <div className="mt-0.5 text-[13px] font-bold tabnum">{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-border bg-muted/20 px-5 py-2.5 text-[11px] text-muted-foreground">
        {isGov ? (
          <>
            <Building2 className="h-3.5 w-3.5 text-primary" />
            State intelligence node · Tier 4 secure access
          </>
        ) : (
          <>
            <Sprout className="h-3.5 w-3.5 text-primary" />
            FPO cooperative account · Mandi-linked intelligence
          </>
        )}
      </div>
    </div>
  );
}
