const API_BASE = import.meta.env.VITE_API_URL ?? "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await res.text()}`);
  }
  return res.json() as Promise<T>;
}

export type RiskLevel = "Low" | "Medium" | "High";

export interface DashboardData {
  kpis: {
    crop: string;
    location: string;
    recommended_market: string;
    expected_price: number;
    expected_profit: number;
    confidence: number;
    risk: RiskLevel;
  };
  recommendation: {
    headline: string;
    market: string;
    state: string;
    sell_pct: number;
    hold_pct: number;
    hold_days: number;
    expected_revenue: number;
    confidence: number;
    insights: string[];
    updated_at: string;
  };
  forecast: Array<{
    day: string;
    actual?: number | null;
    predicted?: number | null;
    lower?: number | null;
    upper?: number | null;
  }>;
  markets: MarketRow[];
  risks: RiskMetric[];
  data_quality: {
    overall_score: number;
    ingestion: string;
    validation: string;
    forecast_engine: string;
    decision_engine: string;
    records: Record<string, number>;
    last_updated: string;
  };
  tickers: Array<{ label: string; price: string; delta: string; up: boolean }>;
}

export interface MarketRow {
  name: string;
  state: string;
  district: string;
  distance: number;
  price: number;
  forecast: number;
  demand: string;
  risk: RiskLevel;
  recommendation: string;
  score: number;
  lat: number;
  lng: number;
}

export interface RiskMetric {
  name: string;
  level: RiskLevel;
  value: number;
  delta: string;
}

export interface ForecastData {
  commodity: string;
  market: string;
  state: string;
  accuracy: number;
  signal: string;
  points: DashboardData["forecast"];
  tomorrow: number;
  day3: number;
  day7: number;
  last_price: number;
  trend_pct: number;
  model: string;
  history_days: number;
  attribution: string[];
}

export interface RiskAction {
  immediate: string;
  monitor: string;
}

export interface RiskData {
  commodity: string;
  market: string;
  state: string;
  metrics: RiskMetric[];
  timeline: Array<{ day: string; price: number; arrival: number; weather: number; transport: number }>;
  explanation: string[];
  action: RiskAction;
}

export interface CommodityInfo {
  name: string;
  record_count: number;
  states: string[];
  market_count: number;
  avg_price: number;
  best_price: number;
  best_market: string;
  best_state: string;
}

export interface ReportRow {
  name: string;
  type: string;
  date: string;
  size: string;
  report_type: string;
}

export const api = {
  health: () => request<{ status: string; data_quality_score: number }>("/health"),
  commodities: () => request<CommodityInfo[]>("/commodities"),
  dashboard: (commodity?: string, state?: string) => {
    const params = new URLSearchParams();
    if (commodity) params.set("commodity", commodity);
    if (state) params.set("state", state);
    const q = params.toString();
    return request<DashboardData>(`/dashboard${q ? `?${q}` : ""}`);
  },
  markets: (commodity: string, state?: string, q?: string) => {
    const params = new URLSearchParams({ commodity });
    if (state) params.set("state", state);
    if (q) params.set("q", q);
    return request<MarketRow[]>(`/markets?${params}`);
  },
  forecast: (commodity: string, market: string, state: string) =>
    request<ForecastData>(`/forecast?commodity=${encodeURIComponent(commodity)}&market=${encodeURIComponent(market)}&state=${encodeURIComponent(state)}`),
  risk: (commodity: string, market?: string, state?: string) => {
    const params = new URLSearchParams({ commodity });
    if (market) params.set("market", market);
    if (state) params.set("state", state);
    return request<RiskData>(`/risk?${params}`);
  },
  reports: () => request<ReportRow[]>("/reports"),
  downloadReportPdf: async (commodity: string, reportType: string) => {
    const params = new URLSearchParams({
      commodity,
      report_type: reportType,
    });
    const res = await fetch(`${API_BASE}/reports/pdf?${params}`);
    if (!res.ok) {
      throw new Error(`PDF export failed: ${res.status}`);
    }
    return res.blob();
  },
  dataQuality: () => request<DashboardData["data_quality"]>("/data-quality"),
  advisor: (message: string, commodity?: string, state?: string) =>
    request<{ reply: string; confidence: number; sources: string[]; commodity?: string | null }>("/advisor/chat", {
      method: "POST",
      body: JSON.stringify({ message, commodity, state }),
    }),
};
