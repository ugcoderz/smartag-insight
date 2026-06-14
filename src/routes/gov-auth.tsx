import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldAlert, BarChart3, ShieldCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/brand-logo";
import { enterGovPortal, setPortalRole } from "@/lib/auth";

export const Route = createFileRoute("/gov-auth")({
  head: () => ({ meta: [{ title: "Government Login · SmartAg Ops" }] }),
  component: GovAuthPage,
});

function GovAuthPage() {
  useEffect(() => {
    enterGovPortal();
  }, []);

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1fr_1.1fr]">

      {/* ── Left: form ────────────────────────────────────────── */}
      <div className="flex flex-col justify-between px-8 py-10 sm:px-14">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <BrandLogo size="sm" />
          <div>
            <div className="text-[13px] font-bold tracking-tight">SmartAg Ops</div>
            <div className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">Government Intelligence</div>
          </div>
        </Link>

        {/* Form */}
        <div className="mx-auto w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-display text-[28px] font-bold tracking-tight">Government & FPO Login</h1>
            <p className="mt-1.5 text-[13px] text-muted-foreground mb-6">
              Access regional market intelligence, supply chain monitoring, and policy risk analytics.
            </p>

            <div className="flex bg-muted/50 p-1 rounded-lg w-fit mb-6">
              <Link to="/auth" className="px-4 py-1.5 rounded-md text-muted-foreground text-[12px] font-medium hover:text-foreground transition-colors">Farmer & Trader</Link>
              <div className="px-4 py-1.5 rounded-md bg-background shadow-sm text-[12px] font-semibold text-foreground">Gov & FPO</div>
            </div>

            <form
              className="mt-8 space-y-3.5"
              onSubmit={(e) => {
                e.preventDefault();
                setPortalRole("gov");
                window.location.href = "/government";
              }}
            >
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">Official Email ID</Label>
                <Input
                  type="email"
                  placeholder="admin@tn.gov.in"
                  defaultValue="admin@tn.gov.in"
                  className="h-9 text-[13px]"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">Password</Label>
                  <a href="#" className="text-[11px] font-medium text-[oklch(0.44_0.18_250)] hover:underline">Forgot?</a>
                </div>
                <Input
                  type="password"
                  placeholder="••••••••"
                  defaultValue="secure1234"
                  className="h-9 text-[13px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">Department Code</Label>
                <Input
                  type="text"
                  placeholder="AGRI-TN-001"
                  defaultValue="AGRI-TN-001"
                  className="h-9 text-[13px]"
                />
              </div>

              <Button type="submit" className="w-full h-9 bg-[oklch(0.44_0.18_250)] hover:bg-[oklch(0.40_0.18_250)] text-white text-[13px] font-semibold mt-4">
                Access Command Center <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-background px-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground/60">
                    Secure Access Only
                  </span>
                </div>
              </div>

            </form>

            <p className="mt-5 text-center text-[12px] text-muted-foreground">
              Not a government official?{" "}
              <Link to="/auth" className="font-semibold text-[oklch(0.44_0.18_250)] hover:underline">
                Farmer Login
              </Link>
            </p>
          </motion.div>
        </div>

        <div className="text-[10px] font-medium text-muted-foreground/60">
          © 2026 SmartAg Ops · High-Security Govt Node · End-to-end encrypted
        </div>
      </div>

      {/* ── Right: brand panel ────────────────────────────────── */}
      <div className="relative hidden overflow-hidden bg-[oklch(0.14_0.02_250)] lg:flex">
        {/* Ambient glow */}
        <div className="absolute inset-0 [background-image:radial-gradient(ellipse_80%_60%_at_20%_20%,oklch(0.44_0.18_250/0.25),transparent_55%),radial-gradient(ellipse_60%_50%_at_80%_80%,oklch(0.53_0.18_160/0.15),transparent_55%)]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.05) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative flex w-full flex-col justify-between p-12 text-white">
          {/* Top label */}
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
            <ShieldCheck className="h-3 w-3" /> State Intelligence Node
          </div>

          {/* Center content */}
          <div className="space-y-5">
            {/* Live alert card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-dark rounded-xl p-5 border border-white/10"
            >
              <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/40">Critical Active Alert</div>
              <div className="mt-2 font-display text-[22px] font-bold leading-tight tracking-tight text-white">
                Tomato Supply Deficit <br/>
                <span className="text-[oklch(0.64_0.17_68)] text-[18px]">Krishnagiri Region · 6 Markets</span>
              </div>
              <div className="mt-1.5 flex items-center gap-3 text-[12px] text-white/50">
                <span>Production dip 22%</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="inline-flex items-center gap-1 text-[oklch(0.64_0.17_68)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" /> High Risk
                </span>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <MapPin className="h-4 w-4" />, label: "Monitored", value: "245 Markets" },
                { icon: <BarChart3 className="h-4 w-4" />, label: "Commodities", value: "68 Active" },
                { icon: <ShieldAlert className="h-4 w-4" />, label: "Risk Alerts", value: "14 Live" },
              ].map((c) => (
                <div key={c.label} className="glass-dark rounded-xl p-4 border border-white/5">
                  <div className="text-[oklch(0.44_0.18_250)]">{c.icon}</div>
                  <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.08em] text-white/40">{c.label}</div>
                  <div className="mt-0.5 text-[15px] font-bold">{c.value}</div>
                </div>
              ))}
            </div>

            {/* Headline */}
            <div>
              <div className="font-display text-[30px] font-bold leading-[1.1] tracking-tight">
                Mission-critical intelligence for{" "}
                <span className="inline bg-gradient-to-r from-[oklch(0.44_0.18_250)] to-[oklch(0.53_0.18_160)] bg-clip-text text-transparent">
                  agricultural policymaking
                </span>
              </div>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/50">
                Answer "Where is the shortage?", "Which markets face price risk?", and "Where should supply be redirected?" instantly.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[10px] text-white/30">
            <span>Gov Cloud Certified · Tier 4 Secure</span>
            <span>Platform v4.2.1-Gov</span>
          </div>
        </div>
      </div>
    </div>
  );
}
