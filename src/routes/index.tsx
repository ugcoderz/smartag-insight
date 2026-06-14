import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  CloudRain,
  Database,
  FileBarChart,
  LineChart,
  MapPin,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Wheat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { BrandLogo } from "@/components/brand-logo";
import { FarmerPortalLink } from "@/components/farmer-portal-link";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartAg Ops" },
      {
        name: "description",
        content:
          "Enterprise mandi intelligence for Indian agriculture — live APMC prices, AI forecasts, risk monitoring, and sell/hold recommendations.",
      },
    ],
  }),
  component: LandingPage,
});

const NAV = [
  { href: "#platform", label: "Platform" },
  { href: "#features", label: "Features" },
  { href: "#data", label: "Data" },
  { href: "#use-cases", label: "Use cases" },
];

const STATS = [
  { value: "1.1M+", label: "APMC price records", sub: "Agmarknet 2024–25" },
  { value: "345K+", label: "Production rows", sub: "State crop yields" },
  { value: "91K+", label: "Weather days", sub: "Pan-India daily" },
  { value: "23", label: "Commodities", sub: "Live mandi coverage" },
];

const FEATURES = [
  {
    icon: MapPin,
    title: "Market Intelligence",
    desc: "Rank mandis by price, distance, demand, and net expected revenue on an interactive map and leaderboard.",
    tag: "Market Intel",
  },
  {
    icon: TrendingUp,
    title: "Price Forecasting",
    desc: "7-day ML forecasts trained on mandi history with confidence bands and sell/hold signals per crop.",
    tag: "Forecast",
  },
  {
    icon: ShieldCheck,
    title: "Risk Center",
    desc: "Composite risk scores for price volatility, arrivals, weather stress, and transport — with action playbooks.",
    tag: "Risk",
  },
  {
    icon: Sparkles,
    title: "AI Advisor",
    desc: "Conversational guidance grounded in live APMC data. Ask where to sell, when to hold, and what to watch.",
    tag: "AI",
  },
  {
    icon: FileBarChart,
    title: "Operational Reports",
    desc: "Export PDF reports with mandi prices, forecasts, risk metrics, and AI recommendations for your team.",
    tag: "Reports",
  },
  {
    icon: BarChart3,
    title: "Command Dashboard",
    desc: "Single view of KPIs, top markets, forecast charts, and the latest AI recommendation for your active crop.",
    tag: "Dashboard",
  },
];

const USE_CASES = [
  {
    icon: Users,
    role: "Farmer Producer Organisations",
    desc: "Coordinate member sales across multiple mandis with shared price visibility and timing guidance.",
  },
  {
    icon: Store,
    role: "Commodity traders & aggregators",
    desc: "Monitor spread opportunities, forecast short-term moves, and reduce exposure before price corrections.",
  },
  {
    icon: Building2,
    role: "Agri operations teams",
    desc: "Run daily stand-ups from one console — markets, risk, forecasts, and exportable reports for leadership.",
  },
];

const DATA_SOURCES = [
  { icon: Database, name: "Agmarknet APMC prices", detail: "Modal prices by mandi, state, and date" },
  { icon: Wheat, name: "Crop production", detail: "State-wise production volumes" },
  { icon: CloudRain, name: "Daily weather", detail: "Rainfall and temperature history" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.45 },
};

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── Nav ───────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-lg">
        <div className="mx-auto flex h-[56px] max-w-6xl items-center justify-between px-5 md:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <BrandLogo size="md" />
            <span className="font-display text-[15px] font-bold tracking-tight">SmartAg Ops</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeSwitcher compact />
            <Button variant="ghost" size="sm" className="hidden h-9 text-[13px] sm:inline-flex" asChild>
              <Link to="/auth">Sign in</Link>
            </Button>
            <Button size="sm" className="h-9 gap-1.5 px-4 gradient-ai text-white text-[13px] shadow-glow-green" asChild>
              <Link to="/auth">
                Open platform <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 gradient-mesh page-glow" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:items-center md:px-6 md:py-24 lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-semibold text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Live Agmarknet · APMC mandi feed
            </div>

            <h1 className="mt-6 font-display text-[2.35rem] font-bold leading-[1.06] tracking-tight md:text-5xl lg:text-[3.25rem]">
              Mandi intelligence for{" "}
              <span className="text-gradient-ai">modern agri operations</span>
            </h1>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground md:text-base">
              SmartAg Ops unifies live mandi prices, machine-learning forecasts, risk monitoring,
              and an AI advisor — so your team decides where and when to sell with confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-11 gap-2 px-6 gradient-ai text-white shadow-glow-green" asChild>
                <Link to="/auth">
                  Farmer Login <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" className="h-11 gap-2 px-6 bg-[oklch(0.44_0.18_250)] hover:bg-[oklch(0.40_0.18_250)] text-white" asChild>
                <Link to="/gov-auth">
                  Gov & FPO Login <ShieldCheck className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {[
                "Official APMC price datasets",
                "PDF export for field teams",
                "Multi-crop mandi coverage",
                "Enterprise-ready console",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-[12px] text-muted-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Product preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-destructive/60" />
                  <span className="h-2 w-2 rounded-full bg-amber/60" />
                  <span className="h-2 w-2 rounded-full bg-primary/60" />
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">Operations Dashboard</span>
              </div>

              <div className="grid gap-0 border-b border-border sm:grid-cols-3">
                {[
                  { label: "Spot price", value: "₹2,450", sub: "Wheat · modal" },
                  { label: "7-day outlook", value: "+3.2%", sub: "Bullish signal" },
                  { label: "Top mandi", value: "Chennai", sub: "Highest net score" },
                ].map((kpi) => (
                  <div key={kpi.label} className="border-b border-border p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{kpi.label}</div>
                    <div className="mt-1 font-display text-xl font-bold tabnum">{kpi.value}</div>
                    <div className="text-[11px] text-muted-foreground">{kpi.sub}</div>
                  </div>
                ))}
              </div>

              <div className="p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold">AI Recommendation</span>
                  <Badge className="h-5 border-0 bg-primary/10 text-[10px] text-primary">Live</Badge>
                </div>
                <div className="rounded-xl border border-primary/15 bg-primary/5 p-4">
                  <p className="text-[14px] font-semibold leading-snug">
                    Sell 70% at Chennai APMC — hold remainder 3 days
                  </p>
                  <p className="mt-1.5 text-[12px] text-muted-foreground">
                    Expected ₹2,600/q · 87% model confidence · Risk LOW
                  </p>
                </div>

                <div className="mt-4 flex items-end gap-1.5">
                  {[45, 58, 52, 68, 74, 71, 82].map((h, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <div className="w-full rounded-t gradient-ai opacity-85" style={{ height: `${h}px` }} />
                      <span className="text-[8px] text-muted-foreground">+{i + 1}d</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────── */}
      <section id="platform" className="border-b border-border bg-card/50 px-5 py-12 md:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Platform at a glance
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <div className="font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">{s.value}</div>
                <div className="mt-1 text-[13px] font-semibold">{s.label}</div>
                <div className="text-[11px] text-muted-foreground">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────── */}
      <section id="features" className="px-5 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              One console for the full sell decision
            </h2>
            <p className="mt-3 text-[15px] text-muted-foreground">
              From mandi discovery to forecast, risk, and export — every module runs on the same live datasets.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:border-primary/25 hover:shadow-elevated"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-wider">
                    {f.tag}
                  </Badge>
                </div>
                <h3 className="mt-5 text-[16px] font-semibold">{f.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Data sources ──────────────────────────────────── */}
      <section id="data" className="border-y border-border bg-muted/25 px-5 py-20 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div {...fadeUp}>
              <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
                <Database className="mr-1 h-3 w-3" /> Data pipeline
              </Badge>
              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Built on real Indian agriculture data
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                Forecasts and recommendations are grounded in Agmarknet mandi prices, state production records,
                and historical weather — not synthetic demos. Data quality is surfaced in-app with ingestion status
                and row counts.
              </p>
              <Button className="mt-6 gap-2" variant="outline" asChild>
                <FarmerPortalLink to="/dashboard">
                  Inspect live datasets <LineChart className="h-4 w-4" />
                </FarmerPortalLink>
              </Button>
            </motion.div>

            <motion.div {...fadeUp} className="space-y-3">
              {DATA_SOURCES.map((d) => (
                <div
                  key={d.name}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <d.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold">{d.name}</div>
                    <div className="text-[12px] text-muted-foreground">{d.detail}</div>
                  </div>
                  <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-primary" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Use cases ─────────────────────────────────────── */}
      <section id="use-cases" className="px-5 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Who it&apos;s for</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Designed for teams that move volume through mandis and need a shared source of market truth.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {USE_CASES.map((u, i) => (
              <motion.div
                key={u.role}
                {...fadeUp}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-card"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-muted text-primary">
                  <u.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold leading-snug">{u.role}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{u.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="px-5 py-16 md:px-6 md:py-24">
        <motion.div
          {...fadeUp}
          className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-primary/20 gradient-ai p-10 text-center text-white shadow-glow-green md:p-14"
        >
          <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_0%,white,transparent_50%)]" aria-hidden />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Access your operations console
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[15px] text-white/85">
              Sign in with your organisation credentials to open markets, forecasts, risk, and AI advisor modules.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" className="h-11 bg-white px-7 text-primary hover:bg-white/92" asChild>
                <Link to="/auth">Sign in</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border-white/35 bg-white/10 px-7 text-white hover:bg-white/18 hover:text-white"
                asChild
              >
                <FarmerPortalLink to="/dashboard">Browse dashboard</FarmerPortalLink>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-border bg-card/40 px-5 py-12 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <BrandLogo size="sm" />
                <span className="font-display text-[14px] font-bold">SmartAg Ops</span>
              </Link>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
                AI-powered mandi intelligence for farmers, FPOs, and agri operations teams across India.
              </p>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Product</div>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li><FarmerPortalLink to="/dashboard" className="text-muted-foreground hover:text-foreground">Dashboard</FarmerPortalLink></li>
                <li><Link to="/market" className="text-muted-foreground hover:text-foreground">Market Intel</Link></li>
                <li><Link to="/forecast" className="text-muted-foreground hover:text-foreground">Price Forecast</Link></li>
                <li><Link to="/advisor" className="text-muted-foreground hover:text-foreground">AI Advisor</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Account</div>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li><Link to="/auth" className="text-muted-foreground hover:text-foreground">Sign in</Link></li>
                <li><Link to="/reports" className="text-muted-foreground hover:text-foreground">Reports</Link></li>
                <li><Link to="/settings" className="text-muted-foreground hover:text-foreground">Settings</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-[12px] text-muted-foreground sm:flex-row">
            <span>© 2026 SmartAg Ops · Mandi intelligence platform</span>
            <span>Agmarknet · Production · Weather datasets</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
