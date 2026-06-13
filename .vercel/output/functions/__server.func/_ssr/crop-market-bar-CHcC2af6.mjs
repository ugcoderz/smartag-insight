import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { B as Button } from "./brand-logo-CXTPUTDv.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BPU9l_yj.mjs";
import { u as useCommodities, g as useMarkets } from "./shell-DkLndMaR.mjs";
import { i as ChevronLeft, f as Sprout, j as ChevronRight, M as MapPin } from "../_libs/lucide-react.mjs";
function CropMarketBar({ value, onChange }) {
  const { data: commodities, isLoading: loadingCommodities } = useCommodities();
  const cropList = commodities ?? [];
  const [commodity, setCommodity] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (commodities?.length && !commodity) {
      const first = commodities[0];
      setCommodity(first.name);
      onChange({
        commodity: first.name,
        market: first.best_market,
        state: first.best_state
      });
    }
  }, [commodities, commodity, onChange]);
  const activeCommodity = commodity ?? value?.commodity ?? cropList[0]?.name ?? "Wheat";
  const activeMeta = cropList.find((c) => c.name === activeCommodity);
  const cropIndex = cropList.findIndex((c) => c.name === activeCommodity);
  const { data: markets, isLoading: loadingMarkets } = useMarkets(activeCommodity);
  const marketOptions = reactExports.useMemo(() => markets ?? [], [markets]);
  reactExports.useEffect(() => {
    if (!marketOptions.length || value?.commodity !== activeCommodity) return;
    const match = marketOptions.find((m) => m.name === value.market && m.state === value.state);
    if (!match) {
      const top = marketOptions[0];
      onChange({ commodity: activeCommodity, market: top.name, state: top.state });
    }
  }, [marketOptions, activeCommodity, value, onChange]);
  const switchCrop = (name) => {
    setCommodity(name);
    const meta = cropList.find((c) => c.name === name);
    onChange({
      commodity: name,
      market: meta?.best_market ?? "",
      state: meta?.best_state ?? ""
    });
  };
  const switchMarket = (key) => {
    const row = marketOptions.find((m) => `${m.name}|${m.state}` === key);
    if (row) {
      onChange({ commodity: activeCommodity, market: row.name, state: row.state });
    }
  };
  const marketKey = value ? `${value.market}|${value.state}` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-border bg-card px-4 py-3 shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "icon",
          className: "h-8 w-8 shrink-0",
          disabled: cropIndex <= 0 || loadingCommodities,
          onClick: () => switchCrop(cropList[cropIndex - 1].name),
          "aria-label": "Previous crop",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: activeCommodity, onValueChange: switchCrop, disabled: loadingCommodities, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 w-[min(100vw-12rem,200px)] text-[13px] font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 truncate", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-3.5 w-3.5 shrink-0 text-[oklch(0.29_0.088_158)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select crop" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-72", children: cropList.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.name, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: c.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-[11px] text-muted-foreground", children: [
            c.market_count,
            " mandis"
          ] })
        ] }, c.name)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "icon",
          className: "h-8 w-8 shrink-0",
          disabled: cropIndex < 0 || cropIndex >= cropList.length - 1 || loadingCommodities,
          onClick: () => switchCrop(cropList[cropIndex + 1].name),
          "aria-label": "Next crop",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden h-6 w-px bg-border sm:block" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Select,
      {
        value: marketKey,
        onValueChange: switchMarket,
        disabled: loadingMarkets || !marketOptions.length,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 w-[min(100vw-8rem,280px)] text-[13px]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 truncate", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: loadingMarkets ? "Loading mandis…" : "Select mandi" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-72", children: marketOptions.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: `${m.name}|${m.state}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: m.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-[11px] text-muted-foreground", children: [
              m.state,
              " · ₹",
              m.price.toLocaleString("en-IN"),
              "/q"
            ] })
          ] }, `${m.name}|${m.state}`)) })
        ]
      }
    ),
    activeMeta && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex flex-wrap gap-3 text-[11px] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Best: ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: activeMeta.best_market }),
        ", ",
        activeMeta.best_state
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Avg ₹",
        activeMeta.avg_price.toLocaleString("en-IN"),
        "/q"
      ] })
    ] })
  ] }) });
}
export {
  CropMarketBar as C
};
