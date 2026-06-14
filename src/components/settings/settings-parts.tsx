import { useEffect, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Check, Server, Database, Cpu } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { SectionCard, StatusDot } from "@/components/primitives";
import { LANGUAGES, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { DashboardData } from "@/lib/api/client";

type DataQuality = DashboardData["data_quality"];

export function SettingsField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <Label className="text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}

export function SettingsStatusRow({
  icon: Icon,
  label,
  value,
  ok,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  ok: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3">
      <div
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-md",
          ok ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive",
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="text-[13px] font-semibold">{value}</div>
      </div>
    </div>
  );
}

export function usePersistedToggles(storageKey: string, defaults: Record<string, boolean>) {
  const [toggles, setToggles] = useState<Record<string, boolean>>(defaults);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setToggles({ ...defaults, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  const setToggle = (id: string, value: boolean) => {
    setToggles((prev) => {
      const next = { ...prev, [id]: value };
      localStorage.setItem(storageKey, JSON.stringify(next));
      return next;
    });
  };

  return { toggles, setToggle };
}

export function useSavedFlash() {
  const [saved, setSaved] = useState(false);
  const flash = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return { saved, flash };
}

type NotificationItem = { id: string; label: string; description: string; defaultOn?: boolean };

export function NotificationPanel({
  items,
  storageKey,
  title,
  description,
  accent = "blue",
}: {
  items: NotificationItem[];
  storageKey: string;
  title: string;
  description: string;
  accent?: "green" | "blue" | "amber";
}) {
  const defaults = Object.fromEntries(items.map((i) => [i.id, i.defaultOn ?? false]));
  const { toggles, setToggle } = usePersistedToggles(storageKey, defaults);

  return (
    <SectionCard title={title} description={description} accent={accent}>
      <div className="space-y-2.5">
        {items.map((n) => (
          <div
            key={n.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3"
          >
            <div className="min-w-0">
              <div className="text-[12px] font-semibold">{n.label}</div>
              <div className="text-[11px] text-muted-foreground">{n.description}</div>
            </div>
            <Switch checked={toggles[n.id]} onCheckedChange={(v) => setToggle(n.id, v)} />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function DeliveryChannels({
  storageKey,
  channels,
}: {
  storageKey: string;
  channels: { id: string; label: string; hint: string }[];
}) {
  const defaults = Object.fromEntries(channels.map((c) => [c.id, c.id === "email"]));
  const { toggles, setToggle } = usePersistedToggles(storageKey, defaults);

  return (
    <SectionCard title="Delivery channels" description="How alerts reach you outside the app" accent="amber">
      <div className="grid gap-2 sm:grid-cols-3">
        {channels.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setToggle(c.id, !toggles[c.id])}
            className={cn(
              "rounded-xl border px-3 py-3 text-left transition-all",
              toggles[c.id]
                ? "border-primary/40 bg-primary/8 ring-1 ring-primary/15"
                : "border-border bg-muted/30 hover:bg-accent/50",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold">{c.label}</span>
              {toggles[c.id] && <Check className="h-3.5 w-3.5 text-primary" />}
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">{c.hint}</p>
          </button>
        ))}
      </div>
    </SectionCard>
  );
}

export function LanguagePicker({
  locale,
  setLocale,
  currency,
  setCurrency,
  languageLabel,
  currencyLabel,
}: {
  locale: Locale;
  setLocale: (l: Locale) => void;
  currency: string;
  setCurrency: (c: string) => void;
  languageLabel: string;
  currencyLabel: string;
}) {
  return (
    <div className="space-y-3">
      <div>
        <Label className="text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
          {languageLabel}
        </Label>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLocale(lang.code as Locale)}
              className={cn(
                "relative flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-[12px] font-medium transition-all",
                locale === lang.code
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-muted/30 text-foreground/70 hover:bg-accent hover:text-foreground",
              )}
            >
              <span className="text-base">{lang.flag}</span>
              <span className="flex-1 truncate">{lang.nativeLabel}</span>
              {locale === lang.code && <Check className="h-3 w-3 shrink-0 text-primary" />}
            </button>
          ))}
        </div>
      </div>
      <SettingsField label={currencyLabel}>
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="flex h-8 w-full rounded-md border border-input bg-background px-3 text-[13px] shadow-xs"
        >
          <option value="inr">INR (₹)</option>
          <option value="usd">USD ($)</option>
        </select>
      </SettingsField>
    </div>
  );
}

export function PlatformStatusCard({
  apiOnline,
  quality,
  qualityLoading,
  accent = "green",
}: {
  apiOnline: boolean;
  quality?: DataQuality;
  qualityLoading: boolean;
  accent?: "green" | "blue";
}) {
  return (
    <SectionCard
      title="Platform status"
      description="Live backend connectivity and dataset health"
      accent={accent}
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SettingsStatusRow icon={Server} label="API server" value={apiOnline ? "Online" : "Offline"} ok={apiOnline} />
        <SettingsStatusRow
          icon={Database}
          label="Data quality"
          value={quality ? `${quality.overall_score}%` : "—"}
          ok={!!quality && quality.overall_score >= 70}
        />
        <SettingsStatusRow
          icon={Cpu}
          label="Forecast engine"
          value={quality?.forecast_engine ?? "—"}
          ok={quality?.forecast_engine === "Running"}
        />
        <SettingsStatusRow
          icon={Cpu}
          label="Decision engine"
          value={quality?.decision_engine ?? "—"}
          ok={quality?.decision_engine === "Online"}
        />
      </div>
      {!qualityLoading && quality && (
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4">
          {[
            { k: "APMC prices", v: quality.records.prices },
            { k: "Production", v: quality.records.production },
            { k: "Weather", v: quality.records.weather },
          ].map(({ k, v }) => (
            <div key={k} className="rounded-md border border-border bg-muted/30 px-3 py-2 text-center">
              <div className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{k}</div>
              <div className="mt-0.5 text-[13px] font-bold tabnum">{v?.toLocaleString("en-IN") ?? "—"} rows</div>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  );
}

export function DatasetsPanel({
  quality,
  title,
  description,
}: {
  quality?: DataQuality;
  title: string;
  description: string;
}) {
  const datasets = [
    { name: "agmarknet_india_historical_prices", rows: quality?.records.prices, label: "APMC modal prices" },
    { name: "India Agriculture Crop Production", rows: quality?.records.production, label: "State production" },
    { name: "india_2000_2024_daily_weather", rows: quality?.records.weather, label: "Daily weather" },
  ];

  return (
    <SectionCard title={title} description={description} accent="blue">
      <div className="grid gap-2 sm:grid-cols-3">
        {datasets.map((d) => (
          <div key={d.name} className="rounded-lg border border-border bg-muted/30 px-4 py-3">
            <div className="flex items-center gap-2">
              <StatusDot label="" status={d.rows ? "active" : "idle"} />
              <span className="truncate text-[12px] font-semibold">{d.label}</span>
            </div>
            <div className="mt-1 truncate font-mono text-[10px] text-muted-foreground">{d.name}</div>
            <div className="mt-2 text-[13px] font-bold tabnum">{d.rows?.toLocaleString("en-IN") ?? "—"} records</div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function SessionPanel({ sessions }: { sessions: { device: string; location: string; current?: boolean }[] }) {
  return (
    <SectionCard title="Active sessions" description="Devices currently signed in to your account" accent="amber">
      <div className="space-y-2">
        {sessions.map((s) => (
          <div
            key={s.device}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3"
          >
            <div>
              <div className="text-[12px] font-semibold">{s.device}</div>
              <div className="text-[11px] text-muted-foreground">{s.location}</div>
            </div>
            {s.current ? (
              <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                This device
              </span>
            ) : (
              <button type="button" className="text-[11px] font-semibold text-destructive hover:underline">
                Sign out
              </button>
            )}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
