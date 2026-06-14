import { useEffect, useState, type ReactNode } from "react";
import {
  Bell,
  Database,
  Monitor,
  Palette,
  Settings2,
  Shield,
  User,
} from "lucide-react";
import { AppShell } from "@/components/shell";
import { SectionCard } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeSettingsPanel } from "@/components/theme-switcher";
import { useI18n, type Locale } from "@/lib/i18n";
import { useDataQuality, useHealth } from "@/lib/api/hooks";
import { cn } from "@/lib/utils";
import { SettingsProfileHero, type ProfileHeroConfig } from "./settings-profile-hero";
import {
  DeliveryChannels,
  DatasetsPanel,
  LanguagePicker,
  NotificationPanel,
  PlatformStatusCard,
  SessionPanel,
  SettingsField,
  useSavedFlash,
} from "./settings-parts";

const CURRENCY_KEY = "smartag_currency";
const DENSITY_KEY = "smartag_ui_density";

export type SettingsViewConfig = {
  portal: "farmer" | "gov";
  title: string;
  subtitle: string;
  planBadge: string;
  profile: ProfileHeroConfig;
  profileForm: {
    nameLabel: string;
    emailLabel: string;
    orgLabel: string;
    roleLabel: string;
    defaultName: string;
    defaultEmail: string;
    defaultOrg: string;
    defaultRole: string;
    roleOptions: { value: string; label: string }[];
    saveLabel: string;
  };
  notifications: {
    storageKey: string;
    title: string;
    description: string;
    items: { id: string; label: string; description: string; defaultOn?: boolean }[];
  };
  deliveryChannels: { storageKey: string; channels: { id: string; label: string; hint: string }[] };
  sessions: { device: string; location: string; current?: boolean }[];
  datasets: { title: string; description: string };
  security: {
    label: string;
    actionLabel: string;
  };
  preferencesPanel: ReactNode;
  integrationsPanel?: ReactNode;
  statusAccent?: "green" | "blue";
  saveButtonClass?: string;
};

export function SettingsView({ config }: { config: SettingsViewConfig }) {
  const { t, locale, setLocale } = useI18n();
  const { data: health, isError: healthError } = useHealth();
  const { data: quality, isLoading: qualityLoading } = useDataQuality();
  const { saved, flash } = useSavedFlash();

  const [name, setName] = useState(config.profileForm.defaultName);
  const [email, setEmail] = useState(config.profileForm.defaultEmail);
  const [org, setOrg] = useState(config.profileForm.defaultOrg);
  const [role, setRole] = useState(config.profileForm.defaultRole);
  const [currency, setCurrencyState] = useState("inr");
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [tab, setTab] = useState("general");

  useEffect(() => {
    const storedCurrency = localStorage.getItem(CURRENCY_KEY);
    const storedDensity = localStorage.getItem(DENSITY_KEY);
    if (storedCurrency) setCurrencyState(storedCurrency);
    if (storedDensity === "compact" || storedDensity === "comfortable") setDensity(storedDensity);
  }, []);

  const setCurrency = (c: string) => {
    setCurrencyState(c);
    localStorage.setItem(CURRENCY_KEY, c);
  };

  const setUiDensity = (d: "comfortable" | "compact") => {
    setDensity(d);
    localStorage.setItem(DENSITY_KEY, d);
    document.documentElement.dataset.density = d;
  };

  const apiOnline = health?.status === "ok" && !healthError;
  const saveProfile = () => flash();

  const btnClass =
    config.saveButtonClass ??
    (config.portal === "gov"
      ? "h-8 bg-primary hover:bg-primary/90 text-white text-[12px]"
      : "h-8 gradient-ai text-white text-[12px] shadow-glow-green");

  const tabs = [
    { id: "general", label: "General", icon: User },
    { id: "alerts", label: "Alerts", icon: Bell },
    { id: "preferences", label: "Preferences", icon: Settings2 },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "system", label: "System", icon: Database },
    ...(config.integrationsPanel ? [{ id: "integrations", label: "Integrations", icon: Shield }] : []),
  ];

  return (
    <AppShell
      title={config.title}
      subtitle={config.subtitle}
      actions={
        <Badge variant="outline" className="h-6 text-[10px] font-bold border-primary/30 text-primary">
          {config.planBadge}
        </Badge>
      }
    >
      <div className="mb-5">
        <SettingsProfileHero profile={config.profile} />
      </div>

      <Tabs value={tab} onValueChange={setTab} className="space-y-4">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-muted/60 p-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="gap-1.5 px-3 py-2 text-[12px] data-[state=active]:shadow-sm"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* ── General ─────────────────────────────────────────── */}
        <TabsContent value="general" className="mt-0 space-y-4">
          <div className="grid gap-4 xl:grid-cols-2">
            <SectionCard
              title={config.portal === "gov" ? "Official Profile" : t("settings_profile")}
              description={
                config.portal === "gov"
                  ? "Your state department credentials"
                  : t("settings_profile_desc")
              }
              accent={config.portal === "gov" ? "blue" : "green"}
            >
              <div className="space-y-3">
                <SettingsField label={config.profileForm.nameLabel}>
                  <Input value={name} onChange={(e) => setName(e.target.value)} className="h-8 text-[13px]" />
                </SettingsField>
                <SettingsField label={config.profileForm.emailLabel}>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    className="h-8 text-[13px]"
                  />
                </SettingsField>
                <SettingsField label={config.profileForm.orgLabel}>
                  <Input value={org} onChange={(e) => setOrg(e.target.value)} className="h-8 text-[13px]" />
                </SettingsField>
                <SettingsField label={config.profileForm.roleLabel}>
                  <Select value={role} onValueChange={setRole}>
                    <SelectTrigger className="h-8 text-[13px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {config.profileForm.roleOptions.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </SettingsField>
                <div className="pt-1">
                  <Button size="sm" className={btnClass} onClick={saveProfile}>
                    {saved ? "Saved ✓" : config.profileForm.saveLabel}
                  </Button>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title={t("settings_locale")}
              description={t("settings_locale_desc")}
              accent="amber"
            >
              <LanguagePicker
                locale={locale}
                setLocale={setLocale}
                currency={currency}
                setCurrency={setCurrency}
                languageLabel={t("settings_language")}
                currencyLabel={t("settings_currency")}
              />
            </SectionCard>
          </div>

          <SessionPanel sessions={config.sessions} />
        </TabsContent>

        {/* ── Alerts ────────────────────────────────────────────── */}
        <TabsContent value="alerts" className="mt-0 space-y-4">
          <NotificationPanel
            storageKey={config.notifications.storageKey}
            title={config.notifications.title}
            description={config.notifications.description}
            items={config.notifications.items}
            accent={config.portal === "gov" ? "amber" : "blue"}
          />
          <DeliveryChannels
            storageKey={config.deliveryChannels.storageKey}
            channels={config.deliveryChannels.channels}
          />
        </TabsContent>

        {/* ── Preferences ───────────────────────────────────────── */}
        <TabsContent value="preferences" className="mt-0">
          {config.preferencesPanel}
        </TabsContent>

        {/* ── Appearance ────────────────────────────────────────── */}
        <TabsContent value="appearance" className="mt-0 space-y-4">
          <SectionCard
            title={t("settings_theme")}
            description={t("settings_theme_desc")}
            accent="blue"
          >
            <ThemeSettingsPanel />
          </SectionCard>

          <SectionCard title="Display density" description="Adjust spacing across dashboards and tables" accent="green">
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "comfortable" as const, label: "Comfortable", hint: "More breathing room" },
                  { id: "compact" as const, label: "Compact", hint: "Fit more data on screen" },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setUiDensity(d.id)}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left transition-all",
                    density === d.id
                      ? "border-primary/40 bg-primary/8 ring-1 ring-primary/15"
                      : "border-border bg-muted/30 hover:bg-accent/50",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-muted-foreground" />
                    <span className="text-[12px] font-semibold">{d.label}</span>
                  </div>
                  <p className="mt-1 text-[10px] text-muted-foreground">{d.hint}</p>
                </button>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        {/* ── Integrations (gov only) ───────────────────────────── */}
        {config.integrationsPanel && (
          <TabsContent value="integrations" className="mt-0">
            {config.integrationsPanel}
          </TabsContent>
        )}

        {/* ── System ────────────────────────────────────────────── */}
        <TabsContent value="system" className="mt-0 space-y-4">
          <PlatformStatusCard
            apiOnline={apiOnline}
            quality={quality}
            qualityLoading={qualityLoading}
            accent={config.statusAccent ?? "green"}
          />
          <DatasetsPanel
            quality={quality}
            title={config.datasets.title}
            description={config.datasets.description}
          />

          <SectionCard title="Data management" description="Export or reset your local preferences" accent="amber">
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="h-8 text-[12px]">
                Export preferences
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-[12px] text-destructive hover:text-destructive"
                onClick={() => {
                  if (confirm("Reset all local SmartAg preferences on this device?")) {
                    Object.keys(localStorage)
                      .filter((k) => k.startsWith("smartag_"))
                      .forEach((k) => localStorage.removeItem(k));
                    window.location.reload();
                  }
                }}
              >
                Reset local settings
              </Button>
            </div>
          </SectionCard>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 shadow-card">
            <div className="text-[12px] text-muted-foreground">
              {config.security.label} ·{" "}
              <strong className="text-foreground">
                {quality?.last_updated
                  ? `Data synced ${new Date(quality.last_updated).toLocaleString("en-IN")}`
                  : "Awaiting backend sync"}
              </strong>
            </div>
            <Button variant="outline" size="sm" className="h-7 text-[11px]">
              {config.security.actionLabel}
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}
