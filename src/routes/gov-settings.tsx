import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Database } from "lucide-react";
import { SectionCard } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { SettingsView } from "@/components/settings/settings-view";
import { SettingsField, useSavedFlash } from "@/components/settings/settings-parts";
import { enterGovPortal } from "@/lib/auth";

const DEFAULT_REGION_KEY = "smartag_gov_default_region";
const RISK_THRESH_KEY = "smartag_gov_risk_threshold";
const CENTRAL_SYNC_KEY = "smartag_gov_central_sync";

export const Route = createFileRoute("/gov-settings")({
  head: () => ({ meta: [{ title: "Government Settings · SmartAg Ops" }] }),
  component: GovSettingsPage,
});

function GovSettingsPage() {
  useEffect(() => {
    enterGovPortal();
  }, []);

  const { t } = useI18n();
  const [defaultRegion, setDefaultRegion] = useState("Tamil Nadu");
  const [riskThreshold, setRiskThreshold] = useState("65");
  const [centralSync, setCentralSync] = useState(true);
  const { saved, flash } = useSavedFlash();

  useEffect(() => {
    const storedRegion = localStorage.getItem(DEFAULT_REGION_KEY);
    const storedThresh = localStorage.getItem(RISK_THRESH_KEY);
    const storedSync = localStorage.getItem(CENTRAL_SYNC_KEY);
    if (storedRegion) setDefaultRegion(storedRegion);
    if (storedThresh) setRiskThreshold(storedThresh);
    if (storedSync) setCentralSync(storedSync === "true");
  }, []);

  const savePreferences = () => {
    localStorage.setItem(DEFAULT_REGION_KEY, defaultRegion);
    localStorage.setItem(RISK_THRESH_KEY, riskThreshold);
    localStorage.setItem(CENTRAL_SYNC_KEY, String(centralSync));
    flash();
  };

  return (
    <SettingsView
      config={{
        portal: "gov",
        title: "Government Settings",
        subtitle: "Portal preferences, integrations, and state dataset configuration",
        planBadge: "Tier 4 Secure Node",
        profile: {
          portal: "gov",
          initials: "SR",
          name: "Dr. S. K. Raman",
          subtitle: "Director of Agriculture · Tamil Nadu",
          planBadge: "Tier 4 Secure Node",
          memberSince: "Mar 2023",
          lastActive: "Active today",
          stats: [
            { label: "Districts", value: "38" },
            { label: "Markets", value: "245" },
            { label: "Active alerts", value: "7" },
          ],
        },
        profileForm: {
          nameLabel: "Full Name",
          emailLabel: "Official Email",
          orgLabel: "Department",
          roleLabel: "Designation",
          defaultName: "Dr. S. K. Raman",
          defaultEmail: "director@agri.tn.gov.in",
          defaultOrg: "Department of Agriculture, Tamil Nadu",
          defaultRole: "director",
          roleOptions: [
            { value: "director", label: "Director of Agriculture" },
            { value: "secretary", label: "Principal Secretary" },
            { value: "analyst", label: "Chief Data Analyst" },
          ],
          saveLabel: "Update Profile",
        },
        notifications: {
          storageKey: "smartag_gov_notifications",
          title: "Risk Notifications",
          description: "Configure when the system should alert you",
          items: [
            {
              id: "shortage",
              label: "Critical shortage alerts",
              description: "When supply drops below 30% of target",
              defaultOn: true,
            },
            {
              id: "crash",
              label: "Price crash warnings",
              description: "When forecast predicts >15% drop",
              defaultOn: true,
            },
            {
              id: "weather",
              label: "Weather disruption alerts",
              description: "IMD Red alerts for major agricultural zones",
              defaultOn: true,
            },
            {
              id: "briefing",
              label: "Weekly regional briefing",
              description: "Automated PDF report every Monday 8AM",
              defaultOn: true,
            },
          ],
        },
        deliveryChannels: {
          storageKey: "smartag_gov_channels",
          channels: [
            { id: "webhook", label: "State webhook", hint: "TNSDMA emergency endpoint" },
            { id: "email", label: "Official email", hint: "director@agri.tn.gov.in" },
            { id: "sms", label: "Secure SMS", hint: "Gov encrypted channel" },
          ],
        },
        sessions: [
          { device: "Chrome · Windows (Gov VPN)", location: "Chennai Secretariat", current: true },
          { device: "Edge · Secure workstation", location: "Madurai Regional Office" },
        ],
        datasets: {
          title: "Connected state datasets",
          description: "Sources powering the Government Intelligence Node",
        },
        security: {
          label: "Secure Gov Node · SOC 2 / ISO 27001",
          actionLabel: "Audit Logs",
        },
        statusAccent: "blue",
        preferencesPanel: (
          <SectionCard
            title="Intelligence Preferences"
            description="Configure default views and risk thresholds"
            accent="green"
          >
            <div className="space-y-3">
              <SettingsField label="Default Jurisdiction (Region)">
                <Select value={defaultRegion} onValueChange={setDefaultRegion}>
                  <SelectTrigger className="h-8 text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                    <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                    <SelectItem value="Punjab">Punjab</SelectItem>
                    <SelectItem value="Karnataka">Karnataka</SelectItem>
                  </SelectContent>
                </Select>
              </SettingsField>
              <SettingsField label="Risk Escalation Threshold">
                <Select value={riskThreshold} onValueChange={setRiskThreshold}>
                  <SelectTrigger className="h-8 text-[13px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="50">Score &gt; 50 (Strict)</SelectItem>
                    <SelectItem value="65">Score &gt; 65 (Balanced)</SelectItem>
                    <SelectItem value="80">Score &gt; 80 (Relaxed)</SelectItem>
                  </SelectContent>
                </Select>
              </SettingsField>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3.5 py-3">
                <div>
                  <div className="text-[12px] font-semibold">Central Data Sync</div>
                  <div className="text-[11px] text-muted-foreground">
                    Share anonymized metrics with federal nodal agencies
                  </div>
                </div>
                <Switch checked={centralSync} onCheckedChange={setCentralSync} />
              </div>
              <div className="pt-1">
                <Button
                  size="sm"
                  className="h-8 bg-primary hover:bg-primary/90 text-white text-[12px]"
                  onClick={savePreferences}
                >
                  {saved ? "Saved ✓" : t("settings_save")}
                </Button>
              </div>
            </div>
          </SectionCard>
        ),
        integrationsPanel: (
          <SectionCard title="API & Integrations" description="Manage webhooks and external system access" accent="blue">
            <div className="space-y-3">
              <SettingsField label="State Emergency Endpoint (Webhook)">
                <div className="flex gap-2">
                  <Input
                    defaultValue="https://tnsdma.tn.gov.in/api/v1/agri-alerts"
                    className="h-8 flex-1 font-mono text-[13px] text-muted-foreground"
                  />
                  <Button variant="outline" size="sm" className="h-8">
                    Test
                  </Button>
                </div>
              </SettingsField>
              <div className="pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground">
                Active API Keys
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2">
                <div className="flex items-center gap-3">
                  <div className="grid h-7 w-7 place-items-center rounded bg-primary/10">
                    <Database className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold">Central Dashboard Sync</div>
                    <div className="font-mono text-[10px] text-muted-foreground">sk_live_gov_...9a8f</div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 px-2 text-[10px] text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  Revoke
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-8 w-full border-dashed text-muted-foreground hover:text-foreground"
              >
                + Generate New API Key
              </Button>
            </div>
          </SectionCard>
        ),
      }}
    />
  );
}
