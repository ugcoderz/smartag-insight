import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Leaf, Github, ArrowRight, Sparkles, BarChart3, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Sign in · SmartAg Ops Advisor" }],
  }),
  component: AuthPage,
});

function AuthPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-between px-6 py-10 sm:px-12">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-lg gradient-ai shadow-elevated">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold">SmartAg Ops Advisor</div>
            <div className="text-[11px] text-muted-foreground">AI Market & Risk Intelligence</div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-semibold tracking-tight"
          >
            Welcome back
          </motion.h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to your operations console.</p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "/";
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">Work email</Label>
              <Input id="email" type="email" placeholder="operator@smartag.io" defaultValue="operator@smartag.io" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a className="text-xs text-primary hover:underline" href="#">Forgot?</a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" defaultValue="demo1234" />
            </div>
            <Button type="submit" className="w-full gradient-ai text-white">
              Sign in <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <div className="relative my-2">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
              <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
                <span className="bg-background px-2 text-muted-foreground">or</span>
              </div>
            </div>
            <Button type="button" variant="outline" className="w-full">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.22-4.74 3.22-8.32z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.1A6.99 6.99 0 0 1 5.47 12c0-.73.13-1.44.36-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.94l3.66-2.84z"/><path fill="#EA4335" d="M12 5.5c1.62 0 3.07.56 4.21 1.64l3.16-3.16C17.45 2.16 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.43 9.14 5.5 12 5.5z"/></svg>
              Continue with Google
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            New here? <Link to="/" className="font-medium text-primary hover:underline">Explore the console</Link>
          </p>
        </div>

        <div className="text-[11px] text-muted-foreground">© 2026 SmartAg Ops · SOC 2 Type II · ISO 27001</div>
      </div>

      <div className="relative hidden overflow-hidden bg-[oklch(0.16_0.02_160)] text-white lg:block">
        <div className="absolute inset-0 gradient-ai opacity-60" />
        <div className="absolute inset-0 [background-image:radial-gradient(circle_at_30%_20%,oklch(1_0_0/0.18),transparent_50%),radial-gradient(circle_at_70%_80%,oklch(1_0_0/0.12),transparent_50%)]" />
        <div className="absolute inset-0 [background-image:linear-gradient(oklch(1_0_0/0.06)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.06)_1px,transparent_1px)] [background-size:36px_36px]" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
            <Sparkles className="h-3.5 w-3.5" /> AI Decision Layer
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-5"
            >
              <div className="text-[11px] uppercase tracking-wider text-white/70">Live recommendation</div>
              <div className="mt-2 font-display text-2xl font-semibold">Sell 70% in Chennai · ₹2,600/q</div>
              <div className="mt-1 text-sm text-white/70">87% confidence · Risk LOW</div>
            </motion.div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { i: <BarChart3 className="h-4 w-4" />, t: "Forecasts", v: "7-day" },
                { i: <Sparkles className="h-4 w-4" />, t: "AI Models", v: "12 live" },
                { i: <ShieldCheck className="h-4 w-4" />, t: "Risk score", v: "98% SLA" },
              ].map((c) => (
                <div key={c.t} className="glass rounded-xl p-3">
                  <div className="text-white/80">{c.i}</div>
                  <div className="mt-2 text-xs text-white/60">{c.t}</div>
                  <div className="text-sm font-semibold">{c.v}</div>
                </div>
              ))}
            </div>

            <div>
              <div className="font-display text-3xl font-semibold leading-tight">
                AI-powered decisions for <span className="text-gradient-ai bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">smarter agriculture</span>
              </div>
              <p className="mt-2 max-w-md text-sm text-white/70">
                Forecast prices, monitor markets, and manage supply risks from a single command center trusted by FPOs and agri-traders.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-white/60">
            <span>Trusted by 240+ FPOs across India</span>
            <span className="flex items-center gap-1"><Github className="h-3 w-3" /> v4.2.1</span>
          </div>
        </div>
      </div>
    </div>
  );
}
