import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useCommodities, a as useHealth, b as useDataQuality, A as AppShell } from "./shell-DkLndMaR.mjs";
import { S as SectionCard, a as StatusDot } from "./primitives-Mvo4Xq9I.mjs";
import { I as Input } from "./input-CwGWuYtA.mjs";
import { L as Label } from "./label-8-Q3kg8q.mjs";
import { S as Switch$1, a as SwitchThumb } from "../_libs/radix-ui__react-switch.mjs";
import { B as Button, c as cn } from "./brand-logo-CXTPUTDv.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BPU9l_yj.mjs";
import { B as Badge } from "./badge-DStmABdG.mjs";
import { u as useI18n, L as LANGUAGES } from "./router-n1yI0Fn8.mjs";
import { T as ThemeSettingsPanel } from "./theme-switcher-BnFt23M7.mjs";
import "../_libs/react-dom.mjs";
import { S as Server, D as Database, C as Cpu, a as Check } from "../_libs/lucide-react.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/radix-ui__react-separator.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-dialog.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/radix-ui__react-tooltip.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/radix-ui__react-popover.mjs";
const Switch = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Switch$1,
  {
    className: cn(
      "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      className
    ),
    ...props,
    ref,
    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SwitchThumb,
      {
        className: cn(
          "pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0"
        )
      }
    )
  }
));
Switch.displayName = Switch$1.displayName;
const DEFAULT_CROP_KEY = "smartag_default_crop";
const HORIZON_KEY = "smartag_forecast_horizon";
function SettingsPage() {
  const {
    t,
    locale,
    setLocale
  } = useI18n();
  const {
    data: commodities
  } = useCommodities();
  const {
    data: health,
    isError: healthError
  } = useHealth();
  const {
    data: quality,
    isLoading: qualityLoading
  } = useDataQuality();
  const cropList = commodities ?? [];
  const [defaultCrop, setDefaultCrop] = reactExports.useState("Wheat");
  const [horizon, setHorizon] = reactExports.useState("7");
  const [saved, setSaved] = reactExports.useState(false);
  reactExports.useEffect(() => {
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
    setTimeout(() => setSaved(false), 2e3);
  };
  const apiOnline = health?.status === "ok" && !healthError;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: t("settings_title"), subtitle: t("settings_sub"), actions: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "h-6 text-[10px] font-bold border-[oklch(0.310_0.095_160)]/30 text-[oklch(0.310_0.095_160)]", children: t("settings_plan") }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { title: "Platform status", description: "Live backend connectivity and dataset health", accent: "green", className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { icon: Server, label: "API server", value: apiOnline ? "Online" : "Offline", ok: apiOnline }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { icon: Database, label: "Data quality", value: quality ? `${quality.overall_score}%` : "—", ok: !!quality && quality.overall_score >= 70 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { icon: Cpu, label: "Forecast engine", value: quality?.forecast_engine ?? "—", ok: quality?.forecast_engine === "Running" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusRow, { icon: Cpu, label: "Decision engine", value: quality?.decision_engine ?? "—", ok: quality?.decision_engine === "Online" })
      ] }),
      !qualityLoading && quality && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4", children: [{
        k: "APMC prices",
        v: quality.records.prices
      }, {
        k: "Production",
        v: quality.records.production
      }, {
        k: "Weather",
        v: quality.records.weather
      }].map(({
        k,
        v
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md border border-border bg-muted/30 px-3 py-2 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[9px] font-bold uppercase tracking-wide text-muted-foreground", children: k }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-0.5 text-[13px] font-bold tabnum", children: [
          v?.toLocaleString("en-IN") ?? "—",
          " rows"
        ] })
      ] }, k)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: t("settings_profile"), description: t("settings_profile_desc"), accent: "green", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_name"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { defaultValue: "Rajesh Kumar", className: "h-8 text-[13px]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_email"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { defaultValue: "operator@smartag.io", type: "email", className: "h-8 text-[13px]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_org"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { defaultValue: "Madurai FPO Cooperative", className: "h-8 text-[13px]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_role"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "ops", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 text-[13px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "ops", children: "Operations Manager" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "trader", children: "Trader" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "admin", children: "Administrator" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "h-8 gradient-ai text-white text-[12px] shadow-glow-green", children: t("settings_save") }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: t("settings_notifications"), description: t("settings_notifications_desc"), accent: "blue", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: [{
        l: "Daily AI recommendation digest",
        d: "Each morning at 6:30 IST",
        v: true
      }, {
        l: "Price-spike alerts",
        d: "Notify when forecast moves >5%",
        v: true
      }, {
        l: "Risk level escalations",
        d: "Alert when risk index exceeds 65",
        v: true
      }, {
        l: "Weekly market report",
        d: "Sent every Monday from live APMC data",
        v: false
      }].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] font-semibold", children: n.l }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: n.d })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { defaultChecked: n.v })
      ] }, n.l)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: t("settings_locale"), description: t("settings_locale_desc"), accent: "amber", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground", children: t("settings_language") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3", children: LANGUAGES.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setLocale(lang.code), className: `relative flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-[12px] font-medium transition-all ${locale === lang.code ? "border-[oklch(0.710_0.158_68)]/40 bg-[oklch(0.710_0.158_68)]/10 text-[oklch(0.500_0.130_68)]" : "border-border bg-muted/30 text-foreground/70 hover:bg-accent hover:text-foreground"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base", children: lang.flag }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate", children: lang.nativeLabel }),
            locale === lang.code && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 shrink-0 text-[oklch(0.500_0.130_68)]" })
          ] }, lang.code)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_currency"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { defaultValue: "inr", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 text-[13px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "inr", children: "INR (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "usd", children: "USD ($)" })
          ] })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: t("settings_theme"), description: t("settings_theme_desc"), accent: "blue", className: "xl:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeSettingsPanel, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: t("settings_data"), description: t("settings_data_desc"), accent: "green", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_default_crop"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: defaultCrop, onValueChange: setDefaultCrop, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 text-[13px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-64", children: cropList.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.name, children: [
            c.name,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-[11px] text-muted-foreground", children: [
              c.market_count,
              " mandis"
            ] })
          ] }, c.name)) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: t("settings_horizon"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: horizon, onValueChange: setHorizon, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 text-[13px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "3", children: "3 days" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "7", children: "7 days" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "14", children: "14 days" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3.5 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] font-semibold", children: t("settings_share_data") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: t("settings_share_data_desc") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { defaultChecked: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", className: "h-8 gradient-ai text-white text-[12px]", onClick: savePreferences, children: saved ? "Saved ✓" : t("settings_save") }),
          cropList.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
            cropList.length,
            " crops in dataset"
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Connected datasets", description: "Sources powering SmartAg intelligence", accent: "blue", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-2 sm:grid-cols-3", children: [{
      name: "agmarknet_india_historical_prices",
      rows: quality?.records.prices,
      label: "APMC modal prices"
    }, {
      name: "India Agriculture Crop Production",
      rows: quality?.records.production,
      label: "State production"
    }, {
      name: "india_2000_2024_daily_weather",
      rows: quality?.records.weather,
      label: "Daily weather"
    }].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusDot, { label: "", status: d.rows ? "active" : "idle" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-semibold truncate", children: d.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-[10px] text-muted-foreground truncate", children: d.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 text-[13px] font-bold tabnum", children: [
        d.rows?.toLocaleString("en-IN") ?? "—",
        " records"
      ] })
    ] }, d.name)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[12px] text-muted-foreground", children: [
        t("settings_security"),
        " ·",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: quality?.last_updated ? `Data synced ${new Date(quality.last_updated).toLocaleString("en-IN")}` : "Awaiting backend sync" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", className: "h-7 text-[11px]", children: t("settings_manage_security") })
    ] })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground", children: label }),
    children
  ] });
}
function StatusRow({
  icon: Icon,
  label,
  value,
  ok
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid h-8 w-8 shrink-0 place-items-center rounded-md ${ok ? "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.29_0.088_158)]" : "bg-destructive/10 text-destructive"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-wide text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] font-semibold", children: value })
    ] })
  ] });
}
export {
  SettingsPage as component
};
