import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/shell";
import { SectionCard } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · SmartAg" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <AppShell title="Settings" subtitle="Profile, notifications and data preferences">
      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Profile">
          <div className="space-y-4">
            <div className="grid gap-1.5"><Label>Full name</Label><Input defaultValue="Rajesh Kumar" /></div>
            <div className="grid gap-1.5"><Label>Email</Label><Input defaultValue="operator@smartag.io" /></div>
            <div className="grid gap-1.5"><Label>Organisation</Label><Input defaultValue="Madurai FPO Cooperative" /></div>
            <div className="grid gap-1.5"><Label>Role</Label>
              <Select defaultValue="ops"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="ops">Operations Manager</SelectItem><SelectItem value="trader">Trader</SelectItem><SelectItem value="admin">Administrator</SelectItem></SelectContent>
              </Select>
            </div>
            <Button className="gradient-ai text-white">Save changes</Button>
          </div>
        </SectionCard>

        <SectionCard title="Notifications & alerts">
          <div className="space-y-4">
            {[
              { l: "Daily AI recommendation digest", d: "Delivered each morning at 6:30 IST", v: true },
              { l: "Price-spike alerts", d: "Notify when forecast moves >5%", v: true },
              { l: "Risk-level escalations", d: "Email + SMS for High risk events", v: true },
              { l: "Weekly market report", d: "Sent every Monday", v: false },
            ].map((n) => (
              <div key={n.l} className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/30 p-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium">{n.l}</div>
                  <div className="text-xs text-muted-foreground">{n.d}</div>
                </div>
                <Switch defaultChecked={n.v} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Language & region">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5"><Label>Language</Label>
              <Select defaultValue="en"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="ta">தமிழ்</SelectItem><SelectItem value="hi">हिन्दी</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5"><Label>Currency</Label>
              <Select defaultValue="inr"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="inr">INR (₹)</SelectItem><SelectItem value="usd">USD ($)</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Data preferences">
          <div className="space-y-4">
            <div className="grid gap-1.5"><Label>Default crop</Label>
              <Select defaultValue="tomato"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="tomato">Tomato</SelectItem><SelectItem value="onion">Onion</SelectItem><SelectItem value="potato">Potato</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5"><Label>Forecast horizon</Label>
              <Select defaultValue="7"><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="3">3 days</SelectItem><SelectItem value="7">7 days</SelectItem><SelectItem value="14">14 days</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3">
              <div><div className="text-sm font-medium">Share anonymised data</div><div className="text-xs text-muted-foreground">Improve forecast models for your region</div></div>
              <Switch defaultChecked />
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
