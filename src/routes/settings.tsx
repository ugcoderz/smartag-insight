import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/shell";
import { SectionCard, StatusDot } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useI18n, LANGUAGES, type Locale } from "@/lib/i18n";
import { useCommodities, useDataQuality, useHealth } from "@/lib/api/hooks";
import { Check, Database, Server, Cpu } from "lucide-react";
import { ThemeSettingsPanel } from "@/components/theme-switcher";

const DEFAULT_CROP_KEY = "smartag_default_crop";
const HORIZON_KEY = "smartag_forecast_horizon";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · SmartAg" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { t, locale, setLocale } = useI18n();
  const { data: commodities } = useCommodities();
  const { data: health, isError: healthError } = useHealth();
  const { data: quality, isLoading: qualityLoading } = useDataQuality();

  const cropList = commodities ?? [];
  const [defaultCrop, setDefaultCrop] = useState("Wheat");
  const [horizon, setHorizon] = useState("7");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedCrop = localStorage.getItem(DEFAULT_CROP_KEY);
    const storedHorizon = localStorage.getItem(HORIZON_KEY);
    if (storedCrop) setDefaultCrop(storedCrop);
    else if (cropList.length) setDefaultCrop(cropList[0].name);
    if (storedHorizon) setHorizon(storedHorizon);
  }, [cropList]);

  const savePreferences = () => {
    localStorage.setItem(DEFAULT_CROP_KEY, defaultCrop);
    localStorage.setItem(HORIZON_KEY, horizon);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const apiOnline = health?.status === "ok" && !healthError;

  return (
    <AppShell
      title={t("settings_title")}
      subtitle={t("settings_sub")}
      actions={
        <Badge variant="outline" className="h-6 text-[10px] font-bold border-[oklch(0.310_0.095_160)]/30 text-[oklch(0.310_0.095_160)]">
          {t("settings_plan")}
        </Badge>
      }
    >
      {/* ── System status ───────────────────────────────────── */}
      <SectionCard
        title="Platform status"
        description="Live backend connectivity and dataset health"
        accent="green"
        className="mb-4"
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatusRow
            icon={Server}
            label="API server"
            value={apiOnline ? "Online" : "Offline"}
            ok={apiOnline}
          />
          <StatusRow
            icon={Database}
            label="Data quality"
            value={quality ? `${quality.overall_score}%` : "—"}
            ok={!!quality && quality.overall_score >= 70}
          />
          <StatusRow
            icon={Cpu}
            label="Forecast engine"
            value={quality?.forecast_engine ?? "—"}
            ok={quality?.forecast_engine === "Running"}
          />
          <StatusRow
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

      <div className="grid gap-4 xl:grid-cols-2">

        {/* Profile */}
        <SectionCard title={t("settings_profile")} description={t("settings_profile_desc")} accent="green">
          <div className="space-y-3">
            <Field label={t("settings_name")}><Input defaultValue="Rajesh Kumar" className="h-8 text-[13px]" /></Field>
            <Field label={t("settings_email")}><Input defaultValue="operator@smartag.io" type="email" className="h-8 text-[13px]" /></Field>
            <Field label={t("settings_org")}><Input defaultValue="Madurai FPO Cooperative" className="h-8 text-[13px]" /></Field>
            <Field label={t("settings_role")}>
              <Select defaultValue="ops">
                <SelectTrigger className="h-8 text-[13px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ops">Operations Manager</SelectItem>
                  <SelectItem value="trader">Trader</SelectItem>
                  <SelectItem value="admin">Administrator</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <div className="pt-1">
              <Button size="sm" className="h-8 gradient-ai text-white text-[12px] shadow-glow-green">{t("settings_save")}</Button>
            </div>
          </div>
        </SectionCard>

        {/* Notifications */}
        <SectionCard title={t("settings_notifications")} description={t("settings_notifications_desc")} accent="blue">
          <div className="space-y-2.5">
            {[
              { l: "Daily AI recommendation digest", d: "Each morning at 6:30 IST", v: true },
              { l: "Price-spike alerts", d: "Notify when forecast moves >5%", v: true },
              { l: "Risk level escalations", d: "Alert when risk index exceeds 65", v: true },
              { l: "Weekly market report", d: "Sent every Monday from live APMC data", v: false },
            ].map((n) => (
              <div key={n.l} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3">
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold">{n.l}</div>
                  <div className="text-[11px] text-muted-foreground">{n.d}</div>
                </div>
                <Switch defaultChecked={n.v} />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Language & region */}
        <SectionCard title={t("settings_locale")} description={t("settings_locale_desc")} accent="amber">
          <div className="space-y-3">
            <div>
              <Label className="text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
                {t("settings_language")}
              </Label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLocale(lang.code as Locale)}
                    className={`relative flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-[12px] font-medium transition-all ${
                      locale === lang.code
                        ? "border-[oklch(0.710_0.158_68)]/40 bg-[oklch(0.710_0.158_68)]/10 text-[oklch(0.500_0.130_68)]"
                        : "border-border bg-muted/30 text-foreground/70 hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    <span className="text-base">{lang.flag}</span>
                    <span className="flex-1 truncate">{lang.nativeLabel}</span>
                    {locale === lang.code && (
                      <Check className="h-3 w-3 shrink-0 text-[oklch(0.500_0.130_68)]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <Field label={t("settings_currency")}>
              <Select defaultValue="inr">
                <SelectTrigger className="h-8 text-[13px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="inr">INR (₹)</SelectItem>
                  <SelectItem value="usd">USD ($)</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </div>
        </SectionCard>

        {/* Theme & appearance */}
        <SectionCard
          title={t("settings_theme")}
          description={t("settings_theme_desc")}
          accent="blue"
          className="xl:col-span-2"
        >
          <ThemeSettingsPanel />
        </SectionCard>

        {/* Data prefs — live crop list */}
        <SectionCard title={t("settings_data")} description={t("settings_data_desc")} accent="green">
          <div className="space-y-3">
            <Field label={t("settings_default_crop")}>
              <Select value={defaultCrop} onValueChange={setDefaultCrop}>
                <SelectTrigger className="h-8 text-[13px]"><SelectValue /></SelectTrigger>
                <SelectContent className="max-h-64">
                  {cropList.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
                      <span className="ml-2 text-[11px] text-muted-foreground">
                        {c.market_count} mandis
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label={t("settings_horizon")}>
              <Select value={horizon} onValueChange={setHorizon}>
                <SelectTrigger className="h-8 text-[13px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">3 days</SelectItem>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="14">14 days</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3.5 py-3">
              <div>
                <div className="text-[12px] font-semibold">{t("settings_share_data")}</div>
                <div className="text-[11px] text-muted-foreground">{t("settings_share_data_desc")}</div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Button size="sm" className="h-8 gradient-ai text-white text-[12px]" onClick={savePreferences}>
                {saved ? "Saved ✓" : t("settings_save")}
              </Button>
              {cropList.length > 0 && (
                <span className="text-[11px] text-muted-foreground">
                  {cropList.length} crops in dataset
                </span>
              )}
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Connected datasets */}
      <SectionCard
        title="Connected datasets"
        description="Sources powering SmartAg intelligence"
        accent="blue"
        className="mt-4"
      >
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            { name: "agmarknet_india_historical_prices", rows: quality?.records.prices, label: "APMC modal prices" },
            { name: "India Agriculture Crop Production", rows: quality?.records.production, label: "State production" },
            { name: "india_2000_2024_daily_weather", rows: quality?.records.weather, label: "Daily weather" },
          ].map((d) => (
            <div key={d.name} className="rounded-lg border border-border bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-2">
                <StatusDot label="" status={d.rows ? "active" : "idle"} />
                <span className="text-[12px] font-semibold truncate">{d.label}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-muted-foreground truncate">{d.name}</div>
              <div className="mt-2 text-[13px] font-bold tabnum">
                {d.rows?.toLocaleString("en-IN") ?? "—"} records
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Security strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 shadow-card">
        <div className="text-[12px] text-muted-foreground">
          {t("settings_security")} ·{" "}
          <strong className="text-foreground">
            {quality?.last_updated
              ? `Data synced ${new Date(quality.last_updated).toLocaleString("en-IN")}`
              : "Awaiting backend sync"}
          </strong>
        </div>
        <Button variant="outline" size="sm" className="h-7 text-[11px]">{t("settings_manage_security")}</Button>
      </div>
    </AppShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <Label className="text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function StatusRow({
  icon: Icon,
  label,
  value,
  ok,
}: {
  icon: typeof Server;
  label: string;
  value: string;
  ok: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3">
      <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-md ${ok ? "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.29_0.088_158)]" : "bg-destructive/10 text-destructive"}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</div>
        <div className="text-[13px] font-semibold">{value}</div>
      </div>
    </div>
  );
}
