import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useCommodities, g as useMarkets, A as AppShell } from "./shell-DkLndMaR.mjs";
import { S as SectionCard, R as RiskBadge } from "./primitives-Mvo4Xq9I.mjs";
import { I as Input } from "./input-CwGWuYtA.mjs";
import { B as Badge } from "./badge-DStmABdG.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BPU9l_yj.mjs";
import { B as Button } from "./brand-logo-CXTPUTDv.mjs";
import "../_libs/react-dom.mjs";
import { i as ChevronLeft, f as Sprout, j as ChevronRight, k as Search, A as ArrowUpDown } from "../_libs/lucide-react.mjs";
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
import "./router-n1yI0Fn8.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "./theme-switcher-BnFt23M7.mjs";
import "../_libs/radix-ui__react-popover.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/tailwind-merge.mjs";
const RISK_COLOR = {
  Low: "#1a6641",
  Medium: "#b8860b",
  High: "#c0392b"
};
function marketKey(m) {
  return `${m.name}|${m.state}`;
}
function MarketMap({ markets, commodity, selectedKey, height = 420 }) {
  const containerRef = reactExports.useRef(null);
  const mapRef = reactExports.useRef(null);
  const layerRef = reactExports.useRef(null);
  const markerRefs = reactExports.useRef(/* @__PURE__ */ new Map());
  reactExports.useEffect(() => {
    if (!containerRef.current || typeof window === "undefined") return;
    let cancelled = false;
    void (async () => {
      const L = await import("../_libs/leaflet.mjs").then(function(n) {
        return n.l;
      });
      await Promise.resolve({});
      if (cancelled || !containerRef.current) return;
      if (!mapRef.current) {
        const map2 = L.map(containerRef.current, {
          scrollWheelZoom: true,
          zoomControl: true
        }).setView([20.5937, 78.9629], 5);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map2);
        layerRef.current = L.layerGroup().addTo(map2);
        mapRef.current = map2;
      }
      const map = mapRef.current;
      const layer = layerRef.current;
      layer.clearLayers();
      markerRefs.current.clear();
      const points = [];
      for (const m of markets) {
        if (m.lat == null || m.lng == null) continue;
        points.push([m.lat, m.lng]);
        const color = RISK_COLOR[m.risk] ?? RISK_COLOR.Medium;
        const key = marketKey(m);
        const marker = L.circleMarker([m.lat, m.lng], {
          radius: m.recommendation === "BEST" ? 10 : 7,
          fillColor: color,
          color: "#ffffff",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.9
        }).bindPopup(
          `<div style="min-width:180px;font-family:system-ui,sans-serif;font-size:12px">
            <div style="font-size:10px;color:#888;margin-bottom:4px">${commodity}</div>
            <strong>${m.name}</strong><br/>
            <span style="color:#666">${m.district}, ${m.state}</span><br/>
            <strong>₹${m.price.toLocaleString("en-IN")}/q</strong> · ${m.forecast >= 0 ? "+" : ""}${m.forecast}% 7d<br/>
            ${m.demand} demand · ${m.risk} risk
          </div>`
        );
        marker.addTo(layer);
        markerRefs.current.set(key, marker);
      }
      if (points.length === 1) {
        map.setView(points[0], 9);
      } else if (points.length > 1) {
        map.fitBounds(L.latLngBounds(points), { padding: [40, 40], maxZoom: 9 });
      } else {
        map.setView([20.5937, 78.9629], 5);
      }
      setTimeout(() => map.invalidateSize(), 100);
    })();
    return () => {
      cancelled = true;
    };
  }, [markets, commodity]);
  reactExports.useEffect(() => {
    if (!selectedKey || !mapRef.current) return;
    void (async () => {
      const marker = markerRefs.current.get(selectedKey);
      if (!marker) return;
      const latlng = marker.getLatLng();
      mapRef.current?.flyTo(latlng, 10, { duration: 0.6 });
      marker.openPopup();
    })();
  }, [selectedKey]);
  reactExports.useEffect(() => {
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      layerRef.current = null;
      markerRefs.current.clear();
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative shrink-0 overflow-hidden border-b border-border",
      style: { height },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: containerRef, className: "h-full w-full z-0" }),
        markets.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-0 grid place-items-center bg-muted/40 text-[13px] text-muted-foreground", children: [
          "No mandi locations for ",
          commodity
        ] })
      ]
    }
  );
}
const MAP_H = 420;
const LEGEND_H = 40;
const PANEL_BODY_H = MAP_H + LEGEND_H;
function MarketPage() {
  const [q, setQ] = reactExports.useState("");
  const [sort, setSort] = reactExports.useState("price");
  const [stateFilter, setStateFilter] = reactExports.useState("all");
  const {
    data: commodities,
    isLoading: loadingCommodities
  } = useCommodities();
  const [commodity, setCommodity] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (commodities?.length && !commodity) {
      setCommodity(commodities[0].name);
    }
  }, [commodities, commodity]);
  const cropList = commodities ?? [];
  const activeCommodity = commodity ?? cropList[0]?.name ?? "Wheat";
  const activeMeta = cropList.find((c) => c.name === activeCommodity);
  const cropIndex = cropList.findIndex((c) => c.name === activeCommodity);
  const apiState = stateFilter === "all" ? void 0 : stateFilter;
  const {
    data: apiMarkets,
    isLoading
  } = useMarkets(activeCommodity, apiState, q);
  const [selectedKey, setSelectedKey] = reactExports.useState(null);
  const stateOptions = reactExports.useMemo(() => {
    const fromCommodity = activeMeta?.states ?? [];
    const fromMarkets = [...new Set((apiMarkets ?? []).map((m) => m.state))].sort();
    return [.../* @__PURE__ */ new Set([...fromCommodity, ...fromMarkets])].sort();
  }, [apiMarkets, activeMeta]);
  const markets = apiMarkets ?? [];
  reactExports.useEffect(() => {
    setSelectedKey(null);
  }, [activeCommodity, stateFilter, q]);
  const filtered = [...markets].sort((a, b) => {
    if (sort === "price") return b.price - a.price;
    if (sort === "forecast") return b.forecast - a.forecast;
    if (sort === "distance") return a.distance - b.distance;
    return 0;
  });
  const bestPrice = markets.length ? Math.max(...markets.map((m) => m.price)) : 0;
  const switchCrop = (name) => {
    setCommodity(name);
    setStateFilter("all");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppShell, { title: "Market Intelligence", subtitle: "Compare mandis across price signals, demand indices, and transport risk.", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 rounded-lg border border-border bg-card px-4 py-3 shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", size: "icon", className: "h-8 w-8 shrink-0", disabled: cropIndex <= 0, onClick: () => switchCrop(cropList[cropIndex - 1].name), "aria-label": "Previous crop", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: activeCommodity, onValueChange: switchCrop, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-9 w-[min(100vw-12rem,220px)] text-[13px] font-semibold", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 truncate", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sprout, { className: "h-3.5 w-3.5 shrink-0 text-[oklch(0.29_0.088_158)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "max-h-72", children: cropList.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: c.name, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: c.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-[11px] text-muted-foreground", children: [
              "₹",
              c.avg_price.toLocaleString("en-IN"),
              "/q avg"
            ] })
          ] }, c.name)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", size: "icon", className: "h-8 w-8 shrink-0", disabled: cropIndex < 0 || cropIndex >= cropList.length - 1, onClick: () => switchCrop(cropList[cropIndex + 1].name), "aria-label": "Next crop", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }) })
      ] }),
      activeMeta && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] border-l border-border pl-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Avg " }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold tabnum", children: [
            "₹",
            activeMeta.avg_price.toLocaleString("en-IN"),
            "/q"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Best " }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold tabnum text-[oklch(0.518_0.174_158)]", children: [
            "₹",
            activeMeta.best_price.toLocaleString("en-IN"),
            "/q"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Top mandi " }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: activeMeta.best_market })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[11px] text-muted-foreground", children: loadingCommodities ? "Loading crops…" : `${cropList.length} crops · ${cropIndex + 1}/${cropList.length}` })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4", children: [{
      label: "Markets tracked",
      value: markets.length.toString()
    }, {
      label: "Best price today",
      value: bestPrice ? `₹${bestPrice.toLocaleString("en-IN")}` : "—"
    }, {
      label: "High-risk markets",
      value: markets.filter((m) => m.risk === "High").length.toString()
    }, {
      label: "Recommended",
      value: markets.filter((m) => m.recommendation === "BEST" || m.recommendation === "GOOD").length.toString()
    }].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card px-4 py-3 shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: c.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 font-display text-xl font-bold tabnum", children: c.value })
    ] }, c.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 shadow-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-[200px] flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: q, onChange: (e) => setQ(e.target.value), placeholder: `Search ${activeCommodity} markets…`, className: "h-8 border-transparent bg-muted/40 pl-8 text-[13px]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: stateFilter, onValueChange: setStateFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 w-40 text-[13px] bg-muted/40 border-transparent", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All states" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { className: "max-h-64", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All states" }),
          stateOptions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-px bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: "Sort:" }),
      ["price", "forecast", "distance"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setSort(s), className: `inline-flex h-7 items-center gap-1 rounded px-2.5 text-[11px] font-semibold capitalize transition-colors ${sort === s ? "bg-foreground text-background" : "bg-muted/50 text-muted-foreground hover:text-foreground"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-2.5 w-2.5" }),
        " ",
        s
      ] }, s))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 xl:grid-cols-[1.45fr_1fr] xl:items-stretch", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: `${activeCommodity} — market comparison`, description: `${filtered.length} mandis · ${isLoading ? "loading…" : `${sort}-sorted`}`, accent: "blue", className: "flex h-full flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "-m-5 flex min-h-0 flex-1 flex-col overflow-hidden border-t border-border", style: {
        height: PANEL_BODY_H
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-0 flex-1 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full min-w-[580px] text-[13px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "sticky top-0 z-10 bg-muted/95 backdrop-blur-sm shadow-[0_1px_0_0_var(--border)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3", children: "Market" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3", children: "State" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right", children: "Distance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right", children: "Price /q" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right", children: "7d trend" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3", children: "Demand" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3", children: "Risk" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right", children: "AI score" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          filtered.map((m, i) => {
            const key = marketKey(m);
            const isSelected = selectedKey === key;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { onClick: () => setSelectedKey(key), className: `cursor-pointer border-b border-border/50 transition-colors hover:bg-muted/30 ${m.recommendation === "BEST" ? "bg-[oklch(0.29_0.088_158)]/3" : ""} ${isSelected ? "ring-1 ring-inset ring-[oklch(0.29_0.088_158)]/40 bg-[oklch(0.29_0.088_158)]/8" : ""}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-5 w-5 items-center justify-center rounded text-[11px] font-bold text-muted-foreground", children: i + 1 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: m.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: m.district })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-[12px] text-muted-foreground", children: m.state }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5 text-right font-mono text-[12px] tabnum text-muted-foreground", children: [
                m.distance,
                " km"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3.5 text-right font-mono font-bold tabnum", children: [
                "₹",
                m.price.toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: `px-3 py-3.5 text-right font-mono text-[12px] font-bold tabnum ${m.forecast >= 0 ? "text-[oklch(0.518_0.174_158)]" : "text-destructive"}`, children: [
                m.forecast >= 0 ? "+" : "",
                m.forecast,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DemandPill, { demand: m.demand }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: m.risk }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3.5 text-right", children: m.recommendation === "BEST" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "gradient-ai border-0 text-white text-[9px] font-bold h-5 px-2", children: "BEST" }) : m.recommendation === "GOOD" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[9px] font-bold h-5 border-[oklch(0.29_0.088_158)]/30 text-[oklch(0.29_0.088_158)]", children: "GOOD" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[9px] font-bold h-5 text-muted-foreground", children: m.recommendation }) })
            ] }, key);
          }),
          !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 9, className: "px-5 py-10 text-center text-muted-foreground", children: "No markets match your filters" }) })
        ] })
      ] }) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Geospatial view", description: `OpenStreetMap · ${activeCommodity} mandi locations`, accent: "green", className: "flex h-full flex-col", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "-m-5 flex flex-col overflow-hidden border-t border-border", style: {
        height: PANEL_BODY_H
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MarketMap, { markets: filtered, commodity: activeCommodity, selectedKey, height: MAP_H }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex shrink-0 flex-wrap items-center gap-4 border-t border-border bg-muted/20 px-5 text-[11px]", style: {
          height: LEGEND_H
        }, children: [{
          label: "Low risk",
          color: "#1a6641"
        }, {
          label: "Medium risk",
          color: "#b8860b"
        }, {
          label: "High risk",
          color: "#c0392b"
        }].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2.5 w-2.5 rounded-full", style: {
            backgroundColor: l.color
          } }),
          l.label
        ] }, l.label)) })
      ] }) })
    ] })
  ] });
}
function DemandPill({
  demand
}) {
  const cls = {
    High: "bg-[oklch(0.518_0.174_158)]/10 text-[oklch(0.33_0.12_158)] border-[oklch(0.518_0.174_158)]/25",
    Medium: "bg-[oklch(0.698_0.154_66)]/10 text-[oklch(0.48_0.14_66)] border-[oklch(0.698_0.154_66)]/30",
    Low: "bg-muted text-muted-foreground border-border"
  }[demand] ?? "bg-muted text-muted-foreground border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] ${cls}`, children: demand });
}
export {
  MarketPage as component
};
