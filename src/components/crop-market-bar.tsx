import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCommodities, useMarkets } from "@/lib/api/hooks";

export interface CropMarketSelection {
  commodity: string;
  market: string;
  state: string;
}

interface CropMarketBarProps {
  value: CropMarketSelection | null;
  onChange: (next: CropMarketSelection) => void;
}

export function CropMarketBar({ value, onChange }: CropMarketBarProps) {
  const { data: commodities, isLoading: loadingCommodities } = useCommodities();
  const cropList = commodities ?? [];
  const [commodity, setCommodity] = useState<string | null>(null);

  useEffect(() => {
    if (commodities?.length && !commodity) {
      const first = commodities[0];
      setCommodity(first.name);
      onChange({
        commodity: first.name,
        market: first.best_market,
        state: first.best_state,
      });
    }
  }, [commodities, commodity, onChange]);

  const activeCommodity = commodity ?? value?.commodity ?? cropList[0]?.name ?? "Wheat";
  const activeMeta = cropList.find((c) => c.name === activeCommodity);
  const cropIndex = cropList.findIndex((c) => c.name === activeCommodity);

  const { data: markets, isLoading: loadingMarkets } = useMarkets(activeCommodity);
  const marketOptions = useMemo(() => markets ?? [], [markets]);

  useEffect(() => {
    if (!marketOptions.length || value?.commodity !== activeCommodity) return;
    const match = marketOptions.find((m) => m.name === value.market && m.state === value.state);
    if (!match) {
      const top = marketOptions[0];
      onChange({ commodity: activeCommodity, market: top.name, state: top.state });
    }
  }, [marketOptions, activeCommodity, value, onChange]);

  const switchCrop = (name: string) => {
    setCommodity(name);
    const meta = cropList.find((c) => c.name === name);
    onChange({
      commodity: name,
      market: meta?.best_market ?? "",
      state: meta?.best_state ?? "",
    });
  };

  const switchMarket = (key: string) => {
    const row = marketOptions.find((m) => `${m.name}|${m.state}` === key);
    if (row) {
      onChange({ commodity: activeCommodity, market: row.name, state: row.state });
    }
  };

  const marketKey = value ? `${value.market}|${value.state}` : "";

  return (
    <div className="mb-4 rounded-lg border border-border bg-card px-4 py-3 shadow-card">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8 shrink-0"
            disabled={cropIndex <= 0 || loadingCommodities}
            onClick={() => switchCrop(cropList[cropIndex - 1].name)}
            aria-label="Previous crop"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <Select value={activeCommodity} onValueChange={switchCrop} disabled={loadingCommodities}>
            <SelectTrigger className="h-9 w-[min(100vw-12rem,200px)] text-[13px] font-semibold">
              <div className="flex items-center gap-2 truncate">
                <Sprout className="h-3.5 w-3.5 shrink-0 text-[oklch(0.29_0.088_158)]" />
                <SelectValue placeholder="Select crop" />
              </div>
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {cropList.map((c) => (
                <SelectItem key={c.name} value={c.name}>
                  <span className="font-medium">{c.name}</span>
                  <span className="ml-2 text-[11px] text-muted-foreground">
                    {c.market_count} mandis
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8 shrink-0"
            disabled={cropIndex < 0 || cropIndex >= cropList.length - 1 || loadingCommodities}
            onClick={() => switchCrop(cropList[cropIndex + 1].name)}
            aria-label="Next crop"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="hidden h-6 w-px bg-border sm:block" />

        <Select
          value={marketKey}
          onValueChange={switchMarket}
          disabled={loadingMarkets || !marketOptions.length}
        >
          <SelectTrigger className="h-9 w-[min(100vw-8rem,280px)] text-[13px]">
            <div className="flex items-center gap-2 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <SelectValue placeholder={loadingMarkets ? "Loading mandis…" : "Select mandi"} />
            </div>
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {marketOptions.map((m) => (
              <SelectItem key={`${m.name}|${m.state}`} value={`${m.name}|${m.state}`}>
                <span className="font-medium">{m.name}</span>
                <span className="ml-2 text-[11px] text-muted-foreground">
                  {m.state} · ₹{m.price.toLocaleString("en-IN")}/q
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {activeMeta && (
          <div className="ml-auto flex flex-wrap gap-3 text-[11px] text-muted-foreground">
            <span>
              Best: <strong className="text-foreground">{activeMeta.best_market}</strong>, {activeMeta.best_state}
            </span>
            <span>
              Avg ₹{activeMeta.avg_price.toLocaleString("en-IN")}/q
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
