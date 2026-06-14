import type { ReactNode } from "react";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Bell, TrendingUp, TrendingDown, Globe, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useDashboard } from "@/lib/api/hooks";
import { useI18n, LANGUAGES, type Locale } from "@/lib/i18n";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { usePortal } from "@/lib/portal";
import { signOut } from "@/lib/auth";

const FALLBACK_TICKERS = [
  { label: "WHEAT",   price: "₹2,450", delta: "+1.2%", up: true },
  { label: "MUSTARD", price: "₹8,340", delta: "+2.4%", up: true },
  { label: "MAIZE",   price: "₹3,750", delta: "-0.6%", up: false },
  { label: "TOMATO",  price: "₹2,560", delta: "+0.8%", up: true },
];

/* ── Language Switcher ──────────────────────────────────── */
function LangSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0, width: 176 });
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  const updateMenuPosition = () => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setMenuStyle({
      top: rect.bottom + 6,
      left: rect.right - 176,
      width: 176,
    });
  };

  useEffect(() => {
    if (!open) return;
    updateMenuPosition();
    const onScrollOrResize = () => updateMenuPosition();
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target)) return;
      const portal = document.getElementById("lang-switcher-menu");
      if (portal?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => {
            if (!v) updateMenuPosition();
            return !v;
          });
        }}
        className="flex items-center gap-1.5 rounded-lg border border-border bg-card/60 px-2.5 py-1.5 text-[11px] font-semibold text-foreground/75 backdrop-blur-sm transition-all hover:bg-accent hover:text-foreground"
        aria-label="Switch language"
        aria-expanded={open}
      >
        <Globe className="h-3 w-3 text-muted-foreground" />
        <span className="hidden sm:inline">{current.nativeLabel}</span>
        <span className="sm:hidden">{current.flag}</span>
        <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          <motion.div
            id="lang-switcher-menu"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            style={{ top: menuStyle.top, left: menuStyle.left, width: menuStyle.width }}
            className="fixed z-[9999] overflow-hidden rounded-xl border border-border bg-card shadow-overlay"
          >
            <div className="p-1">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => { setLocale(lang.code as Locale); setOpen(false); }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[12px] font-medium transition-colors ${
                    locale === lang.code
                      ? "bg-primary/8 text-primary"
                      : "text-foreground/75 hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <span className="text-sm">{lang.flag}</span>
                  <span className="flex-1">{lang.nativeLabel}</span>
                  {locale === lang.code && <Check className="h-3 w-3 text-primary" />}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

/* ── App Shell ──────────────────────────────────────────── */
export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: ReactNode;
  subtitle?: string | ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { data } = useDashboard("Wheat");
  const { t } = useI18n();
  const { isGovPortal } = usePortal();
  const tickers = data?.tickers?.length ? data.tickers : FALLBACK_TICKERS;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full gradient-mesh">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">

          {/* ── Premium Header ─────────────────────────────── */}
          <header className="sticky top-0 z-30 flex h-[52px] items-center border-b border-border bg-card">

            {/* Sidebar trigger */}
            <div className="flex h-full items-center gap-3 border-r border-border/60 px-3">
              <SidebarTrigger className="h-7 w-7 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" />
            </div>

            {/* Market tickers — scrollable ticker strip */}
            <div className="hidden items-center gap-0 overflow-x-auto px-4 xl:flex">
              {tickers.map((t, i) => (
                <div key={t.label} className="flex shrink-0 items-center gap-2 px-3 py-1">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground/60">
                    {t.label}
                  </span>
                  <span className="font-mono text-[13px] font-semibold tabnum">{t.price}</span>
                  <span className={`inline-flex items-center gap-0.5 rounded px-1 py-0.5 font-mono text-[10px] font-bold tabnum ${
                    t.up
                      ? "bg-[oklch(0.530_0.178_160)]/10 text-[oklch(0.380_0.130_160)]"
                      : "bg-destructive/10 text-destructive"
                  }`}>
                    {t.up ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                    {t.delta}
                  </span>
                  {i < tickers.length - 1 && <span className="ml-2 h-3 w-px bg-border" />}
                </div>
              ))}
            </div>

            {/* Right actions */}
            <div className="ml-auto flex items-center gap-2 pr-4">
              {/* Live feed pill */}
              <div className="hidden items-center gap-1.5 rounded-full border border-[oklch(0.530_0.178_160)]/25 bg-[oklch(0.530_0.178_160)]/8 px-2.5 py-1 text-[10px] font-semibold text-[oklch(0.380_0.130_160)] sm:flex">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[oklch(0.530_0.178_160)]" />
                {t("live_feed")}
              </div>

              {/* Language switcher */}
              <LangSwitcher />

              {/* Theme */}
              <ThemeSwitcher compact />

              {/* Notifications */}
              <button
                type="button"
                aria-label="Notifications"
                className="relative grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Bell className="h-3.5 w-3.5" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[oklch(0.710_0.158_68)]" />
              </button>

              {/* Avatar + sign out */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => signOut(isGovPortal ? "gov" : "farmer")}
                  className="hidden h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive sm:inline-flex"
                >
                  Sign out
                </button>
                <div className="grid h-7 w-7 place-items-center rounded-full gradient-ai text-[10px] font-bold text-white shadow-glow-green">
                  {isGovPortal ? "SR" : "RK"}
                </div>
              </div>
            </div>
          </header>

          {/* ── Page content ──────────────────────────────── */}
          <motion.main
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative flex-1 min-w-0"
          >
            <div className="pointer-events-none absolute inset-0 page-glow" aria-hidden />

            {/* Page heading strip */}
            <div className="relative z-40 overflow-visible border-b border-border bg-card px-6 py-5 md:px-8">
              {actions ? (
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    {typeof title === "string" ? (
                      <h1 className="text-xl font-semibold tracking-tight md:text-2xl">{title}</h1>
                    ) : (
                      title
                    )}
                    {subtitle && (
                      <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 pt-1">{actions}</div>
                </div>
              ) : (
                <div className="w-full">
                  {typeof title === "string" ? (
                    <>
                      <h1 className="text-xl font-semibold tracking-tight md:text-2xl">{title}</h1>
                      {subtitle && (
                        <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
                      )}
                    </>
                  ) : (
                    title
                  )}
                </div>
              )}
            </div>

            {/* Main content area */}
            <div className="relative px-6 py-6 md:px-8">
              {children}
            </div>
          </motion.main>
        </div>
      </div>
    </SidebarProvider>
  );
}
