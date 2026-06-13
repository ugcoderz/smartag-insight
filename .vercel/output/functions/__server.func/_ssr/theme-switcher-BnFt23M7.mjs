import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { c as cn } from "./brand-logo-CXTPUTDv.mjs";
import { a as useTheme, T as THEME_MODES, b as THEME_ACCENTS } from "./router-n1yI0Fn8.mjs";
import { R as Root2, T as Trigger, P as Portal, C as Content2 } from "../_libs/radix-ui__react-popover.mjs";
import { O as Monitor, Q as Moon, R as Sun, a as Check, V as Palette } from "../_libs/lucide-react.mjs";
const Popover = Root2;
const PopoverTrigger = Trigger;
const PopoverContent = reactExports.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
  Content2,
  {
    ref,
    align,
    sideOffset,
    className: cn(
      "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)",
      className
    ),
    ...props
  }
) }));
PopoverContent.displayName = Content2.displayName;
const MODE_ICONS = {
  light: Sun,
  dark: Moon,
  system: Monitor
};
function ThemeSwitcher({ compact = false }) {
  const { mode, accent, resolvedMode, setMode, setAccent } = useTheme();
  const ModeIcon = MODE_ICONS[mode === "system" ? "system" : resolvedMode];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Popover, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "aria-label": "Theme settings",
        className: cn(
          "inline-flex items-center justify-center rounded-lg border border-border bg-card/60 text-muted-foreground backdrop-blur-sm transition-all hover:bg-accent hover:text-foreground",
          compact ? "h-8 w-8" : "h-8 gap-1.5 px-2.5 text-[11px] font-semibold"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ModeIcon, { className: "h-3.5 w-3.5" }),
          !compact && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Theme" })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(PopoverContent, { align: "end", className: "w-64 p-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-[12px] font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Palette, { className: "h-3.5 w-3.5 text-primary" }),
          "Appearance"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[11px] text-muted-foreground", children: "Switch light/dark mode and accent color" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: "Mode" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-3 gap-1.5", children: THEME_MODES.map((m) => {
          const Icon = MODE_ICONS[m.id];
          const active = mode === m.id;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setMode(m.id),
              className: cn(
                "flex flex-col items-center gap-1 rounded-lg border px-2 py-2 text-[10px] font-semibold transition-all",
                active ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted/30 text-muted-foreground hover:bg-accent hover:text-foreground"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" }),
                m.label
              ]
            },
            m.id
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: "Accent color" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-2 gap-2", children: THEME_ACCENTS.map((a) => {
          const active = accent === a.id;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setAccent(a.id),
              className: cn(
                "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-all",
                active ? "border-primary/40 bg-primary/8 text-foreground" : "border-border bg-muted/20 text-muted-foreground hover:bg-accent hover:text-foreground"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "h-4 w-4 shrink-0 rounded-full ring-1 ring-black/10",
                    style: { background: a.swatch }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate", children: a.label }),
                active && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3 w-3 shrink-0 text-primary" })
              ]
            },
            a.id
          );
        }) })
      ] })
    ] })
  ] });
}
function ThemeSettingsPanel() {
  const { mode, accent, setMode, setAccent } = useTheme();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground", children: "Display mode" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-3 gap-2", children: THEME_MODES.map((m) => {
        const Icon = MODE_ICONS[m.id];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setMode(m.id),
            className: cn(
              "flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-[11px] font-semibold transition-all",
              mode === m.id ? "border-primary/40 bg-primary/10 text-primary shadow-glow-green" : "border-border bg-muted/30 text-muted-foreground hover:bg-accent hover:text-foreground"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
              m.label
            ]
          },
          m.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-bold uppercase tracking-[0.07em] text-muted-foreground", children: "Accent palette" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 grid grid-cols-2 gap-2", children: THEME_ACCENTS.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setAccent(a.id),
          className: cn(
            "relative overflow-hidden rounded-xl border p-3 text-left transition-all",
            accent === a.id ? "border-primary/40 ring-2 ring-primary/20" : "border-border hover:border-primary/25"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-x-0 top-0 h-1",
                style: { background: a.swatch }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-semibold", children: a.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "h-5 w-5 rounded-full ring-1 ring-black/10",
                  style: { background: a.swatch }
                }
              )
            ] }),
            accent === a.id && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "absolute right-3 top-3 h-3.5 w-3.5 text-primary" })
          ]
        },
        a.id
      )) })
    ] })
  ] });
}
export {
  ThemeSettingsPanel as T,
  ThemeSwitcher as a
};
