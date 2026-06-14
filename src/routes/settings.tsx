import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SectionCard } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { useCommodities } from "@/lib/api/hooks";
import { SettingsView } from "@/components/settings/settings-view";
import { SettingsField, useSavedFlash } from "@/components/settings/settings-parts";
import { enterFarmerPortal } from "@/lib/auth";

const DEFAULT_CROP_KEY = "smartag_default_crop";
const HORIZON_KEY = "smartag_forecast_horizon";
const SHARE_DATA_KEY = "smartag_share_data";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · SmartAg Ops" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  useEffect(() => {
    enterFarmerPortal();
  }, []);

  const { t } = useI18n();
  const { data: commodities } = useCommodities();
  const cropList = commodities ?? [];

  const [defaultCrop, setDefaultCrop] = useState("Wheat");
  const [horizon, setHorizon] = useState("7");
  const [shareData, setShareData] = useState(true);
  const { saved, flash } = useSavedFlash();

  useEffect(() => {
    const storedCrop = localStorage.getItem(DEFAULT_CROP_KEY);
    const storedHorizon = localStorage.getItem(HORIZON_KEY);
    const storedShare = localStorage.getItem(SHARE_DATA_KEY);
    if (storedCrop) setDefaultCrop(storedCrop);
    else if (cropList.length) setDefaultCrop(cropList[0].name);
    if (storedHorizon) setHorizon(storedHorizon);
    if (storedShare) setShareData(storedShare === "true");
  }, [cropList]);

  const savePreferences = () => {
    localStorage.setItem(DEFAULT_CROP_KEY, defaultCrop);
    localStorage.setItem(HORIZON_KEY, horizon);
    localStorage.setItem(SHARE_DATA_KEY, String(shareData));
    flash();
  };

  return (
    <SettingsView
      config={{
        portal: "farmer",
        title: t("settings_title"),
        subtitle: t("settings_sub"),
        planBadge: t("settings_plan"),
        profile: {
          portal: "farmer",
          initials: "RK",
          name: "Rajesh Kumar",
          subtitle: "Operations Manager · Madurai FPO Cooperative",
          planBadge: t("settings_plan"),
          memberSince: "Jan 2024",
          lastActive: "Active today",
          stats: [
            { label: "Crops tracked", value: String(cropList.length || "12") },
            { label: "Markets", value: "245" },
            { label: "Alerts on", value: "4" },
          ],
        },
        profileForm: {
          nameLabel: t("settings_name"),
          emailLabel: t("settings_email"),
          orgLabel: t("settings_org"),
          roleLabel: t("settings_role"),
          defaultName: "Rajesh Kumar",
          defaultEmail: "operator@smartag.io",
          defaultOrg: "Madurai FPO Cooperative",
          defaultRole: "ops",
          roleOptions: [
            { value: "ops", label: "Operations Manager" },
            { value: "trader", label: "Trader" },
            { value: "admin", label: "Administrator" },
          ],
          saveLabel: t("settings_save"),
        },
        notifications: {
          storageKey: "smartag_farmer_notifications",
          title: t("settings_notifications"),
          description: t("settings_notifications_desc"),
          items: [
            {
              id: "digest",
              label: "Daily AI recommendation digest",
              description: "Each morning at 6:30 IST",
              defaultOn: true,
            },
            {
              id: "spike",
              label: "Price-spike alerts",
              description: "Notify when forecast moves >5%",
              defaultOn: true,
            },
            {
              id: "risk",
              label: "Risk level escalations",
              description: "Alert when risk index exceeds 65",
              defaultOn: true,
            },
            {
              id: "weekly",
              label: "Weekly market report",
              description: "Sent every Monday from live APMC data",
              defaultOn: false,
            },
          ],
        },
        deliveryChannels: {
          storageKey: "smartag_farmer_channels",
          channels: [
            { id: "sms", label: "SMS", hint: "+91 ·••• ••321" },
            { id: "whatsapp", label: "WhatsApp", hint: "Business account linked" },
            { id: "email", label: "Email", hint: "operator@smartag.io" },
          ],
        },
        sessions: [
          { device: "Chrome · Windows", location: "Madurai, Tamil Nadu", current: true },
          { device: "Safari · iPhone 15", location: "Madurai, Tamil Nadu" },
        ],
        datasets: {
          title: "Connected datasets",
          description: "Sources powering SmartAg intelligence",
        },
        security: {
          label: t("settings_security"),
          actionLabel: t("settings_manage_security"),
        },
        statusAccent: "green",
        preferencesPanel: (
          <SectionCard title={t("settings_data")} description={t("settings_data_desc")} accent="green">
            <div className="space-y-3">
              <SettingsField label={t("settings_default_crop")}>
                <Select value={defaultCrop} onValueChange={setDefaultCrop}>
                  <SelectTrigger className="h-8 text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {cropList.map((c) => (
                      <SelectItem key={c.name} value={c.name}>
                        {c.name}
                        <span className="ml-2 text-[11px] text-muted-foreground">{c.market_count} mandis</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </SettingsField>
              <SettingsField label={t("settings_horizon")}>
                <Select value={horizon} onValueChange={setHorizon}>
                  <SelectTrigger className="h-8 text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 days</SelectItem>
                    <SelectItem value="7">7 days</SelectItem>
                    <SelectItem value="14">14 days</SelectItem>
                  </SelectContent>
                </Select>
              </SettingsField>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3.5 py-3">
                <div>
                  <div className="text-[12px] font-semibold">{t("settings_share_data")}</div>
                  <div className="text-[11px] text-muted-foreground">{t("settings_share_data_desc")}</div>
                </div>
                <Switch checked={shareData} onCheckedChange={setShareData} />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Button size="sm" className="h-8 gradient-ai text-white text-[12px] shadow-glow-green" onClick={savePreferences}>
                  {saved ? "Saved ✓" : t("settings_save")}
                </Button>
                {cropList.length > 0 && (
                  <span className="text-[11px] text-muted-foreground">{cropList.length} crops in dataset</span>
                )}
              </div>
            </div>
          </SectionCard>
        ),
      }}
    />
  );
}
