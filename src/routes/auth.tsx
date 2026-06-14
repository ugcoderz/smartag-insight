import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, BarChart3, ShieldCheck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/brand-logo";
import { FarmerPortalLink } from "@/components/farmer-portal-link";
import { enterFarmerPortal, setPortalRole } from "@/lib/auth";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in · SmartAg Ops" }] }),
  component: AuthPage,
});

function AuthPage() {
  useEffect(() => {
    enterFarmerPortal();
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
            <div className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">AI Command Center</div>
          </div>
        </Link>

        {/* Form */}
        <div className="mx-auto w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="font-display text-[28px] font-bold tracking-tight">Sign in</h1>
            <p className="mt-1.5 text-[13px] text-muted-foreground mb-6">
              Access your operations console and AI intelligence layer.
            </p>

            <div className="flex bg-muted/50 p-1 rounded-lg w-fit mb-6">
              <div className="px-4 py-1.5 rounded-md bg-background shadow-sm text-[12px] font-semibold text-foreground">Farmer & Trader</div>
              <Link to="/gov-auth" className="px-4 py-1.5 rounded-md text-muted-foreground text-[12px] font-medium hover:text-foreground transition-colors">Gov & FPO</Link>
            </div>

            <form
              className="mt-8 space-y-3.5"
              onSubmit={(e) => {
                e.preventDefault();
                setPortalRole("farmer");
                window.location.href = "/dashboard";
              }}
            >
              <div className="space-y-1.5">
                <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">Work email</Label>
                <Input
                  type="email"
                  placeholder="operator@smartag.io"
                  defaultValue="operator@smartag.io"
                  className="h-9 text-[13px]"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted-foreground">Password</Label>
                  <a href="#" className="text-[11px] font-medium text-[oklch(0.29_0.088_158)] hover:underline">Forgot?</a>
                </div>
                <Input
                  type="password"
                  placeholder="••••••••"
                  defaultValue="demo1234"
                  className="h-9 text-[13px]"
                />
              </div>

              <Button type="submit" className="w-full h-9 gradient-ai text-white text-[13px] font-semibold">
                Sign in <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>

              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-background px-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground/60">
                    or continue with
                  </span>
                </div>
              </div>

              <Button type="button" variant="outline" className="w-full h-9 text-[13px]">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.22-4.74 3.22-8.32z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.1A6.99 6.99 0 0 1 5.47 12c0-.73.13-1.44.36-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.94l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.5c1.62 0 3.07.56 4.21 1.64l3.16-3.16C17.45 2.16 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.43 9.14 5.5 12 5.5z"/>
                </svg>
                Google SSO
              </Button>
            </form>

            <p className="mt-5 text-center text-[12px] text-muted-foreground">
              New here?{" "}
              <Link to="/" className="font-semibold text-primary hover:underline">
                Back to home
              </Link>
              {" · "}
              <FarmerPortalLink to="/dashboard" className="font-semibold text-primary hover:underline">
                View dashboard
              </FarmerPortalLink>
            </p>
          </motion.div>
        </div>

        <div className="text-[10px] font-medium text-muted-foreground/60">
          © 2026 SmartAg Ops · SOC 2 Type II · ISO 27001 · GDPR compliant
        </div>
      </div>

      {/* ── Right: brand panel ────────────────────────────────── */}
      <div className="relative hidden overflow-hidden bg-[oklch(0.092_0.014_248)] lg:flex">
        {/* Ambient glow */}
        <div className="absolute inset-0 [background-image:radial-gradient(ellipse_80%_60%_at_20%_20%,oklch(0.29_0.06_158/0.35),transparent_55%),radial-gradient(ellipse_60%_50%_at_80%_80%,oklch(0.505_0.18_258/0.25),transparent_55%)]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.07) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative flex w-full flex-col justify-between p-12 text-white">
          {/* Top label */}
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
            <Sparkles className="h-3 w-3" /> AI Decision Layer · v4.2
          </div>

          {/* Center content */}
          <div className="space-y-5">
            {/* Live rec card */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-dark rounded-xl p-5"
            >
              <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/40">Live recommendation</div>
              <div className="mt-2 font-display text-[22px] font-bold leading-tight tracking-tight">
                Sell 70% in Chennai{" "}
                <span className="text-[oklch(0.29_0.088_158)]">·</span>{" "}
                ₹2,600/q
              </div>
              <div className="mt-1.5 flex items-center gap-3 text-[12px] text-white/50">
                <span>87% confidence</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="inline-flex items-center gap-1 text-[oklch(0.70_0.17_158)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" /> Risk LOW
                </span>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <BarChart3 className="h-4 w-4" />, label: "Forecasts", value: "7-day" },
                { icon: <Sparkles className="h-4 w-4" />, label: "AI models", value: "12 live" },
                { icon: <ShieldCheck className="h-4 w-4" />, label: "Uptime SLA", value: "99.9%" },
              ].map((c) => (
                <div key={c.label} className="glass-dark rounded-xl p-4">
                  <div className="text-white/50">{c.icon}</div>
                  <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.08em] text-white/40">{c.label}</div>
                  <div className="mt-0.5 text-[15px] font-bold">{c.value}</div>
                </div>
              ))}
            </div>

            {/* Headline */}
            <div>
              <div className="font-display text-[30px] font-bold leading-[1.1] tracking-tight">
                Enterprise-grade intelligence for{" "}
                <span className="text-gradient-ai inline bg-gradient-to-r from-[oklch(0.60_0.14_158)] to-[oklch(0.65_0.20_258)] bg-clip-text text-transparent">
                  modern agriculture
                </span>
              </div>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-white/50">
                Forecast prices with 92% accuracy, monitor 6 mandis in real time, and execute data-driven selling decisions — all from one command center.
              </p>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-1.5">
                {["#1a4a35", "#1e3a6e", "#4a3000"].map((c) => (
                  <div key={c} className="grid h-7 w-7 place-items-center rounded-full border-2 border-[oklch(0.092_0.014_248)] text-[10px] font-bold text-white" style={{ background: c }}>
                    {c[1].toUpperCase()}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-white/40">
                <TrendingUp className="h-3 w-3" />
                Trusted by <strong className="text-white/70">240+ FPOs</strong> across India
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[10px] text-white/30">
            <span>SOC 2 certified · ISO 27001</span>
            <span>Platform v4.2.1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
