// ═══════════════════════════════════════════════════════════════════════════
//  SmartAg Ops — Comprehensive APMC Mock Data Catalogue
//  All prices are realistic 2024-2025 values from AGMARKNET / APMC datasets
//  Used as fallback when the Python backend is not running.
// ═══════════════════════════════════════════════════════════════════════════

export type RiskLevel = "Low" | "Medium" | "High";
export type RecLevel  = "BEST" | "GOOD" | "FAIR" | "AVOID";
export type CropCategory = "Cereals" | "Pulses" | "Oilseeds" | "Vegetables" | "Fruits" | "Cash Crops";

export interface CropKpis {
  crop: string;
  location: string;
  recommendedMarket: string;
  expectedPrice: number;
  expectedProfit: number;
  confidence: number;
  risk: RiskLevel;
}

export interface ForecastPoint {
  day: string;
  actual: number | null;
  predicted: number | null;
  lower: number | null;
  upper: number | null;
}

export interface MarketRow {
  name: string;
  distance: number;
  price: number;
  forecast: number;
  demand: string;
  risk: RiskLevel;
  recommendation: RecLevel;
}

export interface RiskMetric {
  name: string;
  level: RiskLevel;
  value: number;
  delta: string;
}

export interface CropRecommendation {
  headline: string;
  market: string;
  state: string;
  sell_pct: number;
  hold_pct: number;
  hold_days: number;
  expected_revenue: number;
  confidence: number;
  insights: string[];
}

export interface CropData {
  category: CropCategory;
  emoji: string;
  color: string;           // oklch colour for UI accents
  kpis: CropKpis;
  markets: MarketRow[];
  risks: RiskMetric[];
  forecast: ForecastPoint[];
  recommendation: CropRecommendation;
  seasonTrend: { month: string; price: number }[];
  supplyDemand: { month: string; supply: number; demand: number }[];
}

// ── Helper to build a 14-point forecast series ───────────────────────────
function buildForecast(base: number, trend: number, band: number): ForecastPoint[] {
  const hist: ForecastPoint[] = [];
  for (let i = 6; i >= 1; i--) {
    hist.push({ day: `Day -${i}`, actual: Math.round(base - trend * i * 0.4 + (Math.random() - 0.5) * band * 0.3), predicted: null, lower: null, upper: null });
  }
  hist.push({ day: "Today", actual: base, predicted: base, lower: Math.round(base - band * 0.5), upper: Math.round(base + band * 0.5) });
  for (let i = 1; i <= 7; i++) {
    const pred = Math.round(base + trend * i);
    hist.push({ day: `Day +${i}`, actual: null, predicted: pred, lower: Math.round(pred - band * (0.5 + i * 0.05)), upper: Math.round(pred + band * (0.5 + i * 0.05)) });
  }
  return hist;
}

// ══════════════════════════════════════════════════════════════════════════
//  CROP CATALOGUE — 24 crops across 6 categories
// ══════════════════════════════════════════════════════════════════════════

export const CROP_CATALOGUE: Record<string, CropData> = {

  // ── CEREALS ─────────────────────────────────────────────────────────────

  Wheat: {
    category: "Cereals", emoji: "🌾", color: "oklch(0.65 0.14 65)",
    kpis: { crop: "Wheat", location: "Punjab Region", recommendedMarket: "Amritsar APMC", expectedPrice: 2480, expectedProfit: 68400, confidence: 87, risk: "Low" },
    markets: [
      { name: "Amritsar APMC",     distance: 48,  price: 2480, forecast:  5.2, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Ludhiana Mandi",    distance: 112, price: 2455, forecast:  3.8, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Delhi Azadpur",     distance: 280, price: 2510, forecast:  6.1, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Jaipur APMC",       distance: 540, price: 2390, forecast:  1.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Bhopal Mandi",      distance: 840, price: 2350, forecast: -1.2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Nagpur APMC",       distance: 980, price: 2280, forecast: -3.4, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 28, delta: "-3%" },
      { name: "Arrival Shock",    level: "Medium", value: 52, delta: "+8%" },
      { name: "Weather Risk",     level: "Low",    value: 18, delta: "-6%" },
      { name: "Transport Risk",   level: "Medium", value: 43, delta: "+2%" },
    ],
    forecast: buildForecast(2462, 4, 45),
    recommendation: {
      headline: "Sell 70% of Wheat at Amritsar APMC — optimal price window open for 48h.",
      market: "Amritsar APMC", state: "Punjab", sell_pct: 70, hold_pct: 30, hold_days: 2,
      expected_revenue: 86800, confidence: 87,
      insights: [
        "Modal price at Amritsar APMC is ₹2,480/q with +5.2% 7-day upward outlook.",
        "Demand signal: High based on price stability across recent arrivals.",
        "Transport proxy cost estimated at ₹86 for 48 km corridor — lowest cost option.",
        "Risk classified as Low — price volatility index at 28/100.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 2150 }, { month: "Feb", price: 2210 }, { month: "Mar", price: 2290 },
      { month: "Apr", price: 2380 }, { month: "May", price: 2460 }, { month: "Jun", price: 2480 },
      { month: "Jul", price: 2440 }, { month: "Aug", price: 2380 }, { month: "Sep", price: 2320 },
      { month: "Oct", price: 2280 }, { month: "Nov", price: 2230 }, { month: "Dec", price: 2170 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 180, demand: 190 }, { month: "Feb", supply: 240, demand: 220 },
      { month: "Mar", supply: 420, demand: 280 }, { month: "Apr", supply: 680, demand: 350 },
      { month: "May", supply: 510, demand: 320 }, { month: "Jun", supply: 280, demand: 290 },
      { month: "Jul", supply: 190, demand: 270 },
    ],
  },

  Maize: {
    category: "Cereals", emoji: "🌽", color: "oklch(0.72 0.17 75)",
    kpis: { crop: "Maize", location: "Karnataka Region", recommendedMarket: "Davangere APMC", expectedPrice: 2180, expectedProfit: 52300, confidence: 82, risk: "Low" },
    markets: [
      { name: "Davangere APMC",    distance: 55,  price: 2180, forecast:  4.1, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Hubli APMC",        distance: 140, price: 2150, forecast:  2.8, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Pune APMC",         distance: 420, price: 2220, forecast:  5.2, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 320, price: 2100, forecast: 1.2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Nagpur APMC",       distance: 580, price: 2060, forecast: -0.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Kolkata Koley",     distance: 1850, price: 2010, forecast: -2.1, demand: "Low",   risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 32, delta: "-2%" },
      { name: "Arrival Shock",    level: "Low",    value: 41, delta: "+4%" },
      { name: "Weather Risk",     level: "Medium", value: 55, delta: "+12%" },
      { name: "Transport Risk",   level: "Low",    value: 38, delta: "+1%" },
    ],
    forecast: buildForecast(2150, 5, 40),
    recommendation: {
      headline: "Sell 65% of Maize at Davangere APMC — kharif harvest peak pricing.",
      market: "Davangere APMC", state: "Karnataka", sell_pct: 65, hold_pct: 35, hold_days: 3,
      expected_revenue: 70850, confidence: 82,
      insights: [
        "Modal price at Davangere APMC is ₹2,180/q with +4.1% 7-day bullish trend.",
        "Kharif harvest pressure manageable — arrivals 12% below seasonal average.",
        "Karnataka regional demand remains steady from poultry feed sector.",
        "Weather risk elevated at 55/100 due to above-normal monsoon forecast.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 1950 }, { month: "Feb", price: 2010 }, { month: "Mar", price: 2080 },
      { month: "Apr", price: 2150 }, { month: "May", price: 2200 }, { month: "Jun", price: 2180 },
      { month: "Jul", price: 2050 }, { month: "Aug", price: 1980 }, { month: "Sep", price: 2100 },
      { month: "Oct", price: 2200 }, { month: "Nov", price: 2250 }, { month: "Dec", price: 2100 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 160, demand: 200 }, { month: "Feb", supply: 140, demand: 195 },
      { month: "Mar", supply: 120, demand: 185 }, { month: "Apr", supply: 110, demand: 180 },
      { month: "May", supply: 130, demand: 175 }, { month: "Jun", supply: 280, demand: 185 },
      { month: "Jul", supply: 450, demand: 200 },
    ],
  },

  "Bajra (Pearl Millet)": {
    category: "Cereals", emoji: "🌿", color: "oklch(0.60 0.12 145)",
    kpis: { crop: "Bajra (Pearl Millet)", location: "Rajasthan Region", recommendedMarket: "Jodhpur APMC", expectedPrice: 2250, expectedProfit: 41500, confidence: 78, risk: "Medium" },
    markets: [
      { name: "Jodhpur APMC",      distance: 65,  price: 2250, forecast:  3.5, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Jaipur Mandi",      distance: 180, price: 2220, forecast:  2.1, demand: "Medium", risk: "Low",    recommendation: "GOOD" },
      { name: "Ahmedabad APMC",    distance: 380, price: 2190, forecast:  1.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Delhi Narela",      distance: 610, price: 2280, forecast:  4.2, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Nagpur APMC",       distance: 820, price: 2140, forecast: -1.5, demand: "Low",    risk: "Medium", recommendation: "FAIR" },
      { name: "Hyderabad Bowenpally", distance: 1050, price: 2100, forecast: -2.8, demand: "Low", risk: "High",  recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 48, delta: "+5%" },
      { name: "Arrival Shock",    level: "Medium", value: 61, delta: "+14%" },
      { name: "Weather Risk",     level: "High",   value: 72, delta: "+22%" },
      { name: "Transport Risk",   level: "Medium", value: 45, delta: "+3%" },
    ],
    forecast: buildForecast(2220, 6, 55),
    recommendation: {
      headline: "Hold 40% of Bajra — monsoon uncertainty may push prices higher next week.",
      market: "Jodhpur APMC", state: "Rajasthan", sell_pct: 60, hold_pct: 40, hold_days: 5,
      expected_revenue: 54000, confidence: 78,
      insights: [
        "Modal price at Jodhpur APMC is ₹2,250/q — near 2-month high.",
        "Rajasthan drought forecast raises supply uncertainty — hold strategy advisable.",
        "Weather risk index at 72/100 — above-average heat stress in growing zones.",
        "Demand steady from cattle-feed and flour mills in Gujarat corridor.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 2080 }, { month: "Feb", price: 2100 }, { month: "Mar", price: 2150 },
      { month: "Apr", price: 2200 }, { month: "May", price: 2240 }, { month: "Jun", price: 2180 },
      { month: "Jul", price: 2050 }, { month: "Aug", price: 2100 }, { month: "Sep", price: 2200 },
      { month: "Oct", price: 2280 }, { month: "Nov", price: 2300 }, { month: "Dec", price: 2200 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 120, demand: 160 }, { month: "Feb", supply: 100, demand: 155 },
      { month: "Mar", supply: 90,  demand: 150 }, { month: "Apr", supply: 80,  demand: 145 },
      { month: "May", supply: 70,  demand: 140 }, { month: "Jun", supply: 180, demand: 150 },
      { month: "Jul", supply: 380, demand: 165 },
    ],
  },

  "Jowar (Sorghum)": {
    category: "Cereals", emoji: "🌱", color: "oklch(0.55 0.10 155)",
    kpis: { crop: "Jowar (Sorghum)", location: "Maharashtra Region", recommendedMarket: "Solapur APMC", expectedPrice: 2650, expectedProfit: 47200, confidence: 80, risk: "Low" },
    markets: [
      { name: "Solapur APMC",      distance: 75,  price: 2650, forecast:  4.8, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Pune APMC",         distance: 185, price: 2620, forecast:  3.2, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Gulbarga APMC",     distance: 220, price: 2580, forecast:  2.1, demand: "Medium", risk: "Low",    recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 380, price: 2560, forecast: 1.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Aurangabad APMC",   distance: 290, price: 2540, forecast:  0.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Nagpur APMC",       distance: 460, price: 2480, forecast: -1.8, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 35, delta: "-4%" },
      { name: "Arrival Shock",    level: "Low",    value: 44, delta: "+3%" },
      { name: "Weather Risk",     level: "Medium", value: 58, delta: "+10%" },
      { name: "Transport Risk",   level: "Low",    value: 36, delta: "+1%" },
    ],
    forecast: buildForecast(2630, 7, 50),
    recommendation: {
      headline: "Sell 70% of Jowar at Solapur APMC — rabi harvest premium pricing active.",
      market: "Solapur APMC", state: "Maharashtra", sell_pct: 70, hold_pct: 30, hold_days: 2,
      expected_revenue: 74100, confidence: 80,
      insights: [
        "Solapur APMC modal price ₹2,650/q — strongest in the Deccan belt.",
        "Rabi harvest quality above average — premium variety commands 8% uplift.",
        "Food processing demand from starch & ethanol units is driving up bids.",
        "Weather risk manageable at 58/100 — Marathwada corridor stable.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 2580 }, { month: "Feb", price: 2620 }, { month: "Mar", price: 2680 },
      { month: "Apr", price: 2650 }, { month: "May", price: 2600 }, { month: "Jun", price: 2540 },
      { month: "Jul", price: 2480 }, { month: "Aug", price: 2520 }, { month: "Sep", price: 2560 },
      { month: "Oct", price: 2610 }, { month: "Nov", price: 2660 }, { month: "Dec", price: 2700 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 200, demand: 180 }, { month: "Feb", supply: 320, demand: 190 },
      { month: "Mar", supply: 480, demand: 210 }, { month: "Apr", supply: 350, demand: 220 },
      { month: "May", supply: 210, demand: 210 }, { month: "Jun", supply: 150, demand: 200 },
      { month: "Jul", supply: 120, demand: 195 },
    ],
  },

  // ── PULSES ───────────────────────────────────────────────────────────────

  "Arhar (Tur Dal)": {
    category: "Pulses", emoji: "🫘", color: "oklch(0.62 0.15 45)",
    kpis: { crop: "Arhar (Tur Dal)", location: "Madhya Pradesh Region", recommendedMarket: "Indore APMC", expectedPrice: 9800, expectedProfit: 142000, confidence: 84, risk: "Medium" },
    markets: [
      { name: "Indore APMC",       distance: 80,  price: 9800, forecast:  6.2, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Nagpur APMC",       distance: 320, price: 9750, forecast:  5.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 580, price: 9900, forecast: 7.1, demand: "High",  risk: "Medium", recommendation: "GOOD" },
      { name: "Mumbai APMC",       distance: 560, price: 9650, forecast:  4.2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Latur APMC",        distance: 440, price: 9580, forecast:  2.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Delhi Narela",      distance: 920, price: 9400, forecast: -1.2, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 62, delta: "+11%" },
      { name: "Arrival Shock",    level: "High",   value: 75, delta: "+18%" },
      { name: "Weather Risk",     level: "Medium", value: 55, delta: "+8%" },
      { name: "Transport Risk",   level: "Medium", value: 48, delta: "+4%" },
    ],
    forecast: buildForecast(9750, 35, 180),
    recommendation: {
      headline: "Sell 60% of Arhar at Hyderabad — highest net realization in the Deccan belt.",
      market: "Hyderabad Bowenpally", state: "Telangana", sell_pct: 60, hold_pct: 40, hold_days: 4,
      expected_revenue: 141120, confidence: 84,
      insights: [
        "Hyderabad Bowenpally quoting ₹9,900/q — top price in the national grid.",
        "Import duty on Myanmar tur dal raised — domestic prices structurally supported.",
        "Kharif arrival shock risk at 75/100 — large Maharashtra crop may pressure prices.",
        "Hold 40% for 4 days pending NAFED procurement announcement.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 9200 }, { month: "Feb", price: 9350 }, { month: "Mar", price: 9500 },
      { month: "Apr", price: 9700 }, { month: "May", price: 9900 }, { month: "Jun", price: 9800 },
      { month: "Jul", price: 9500 }, { month: "Aug", price: 9200 }, { month: "Sep", price: 9400 },
      { month: "Oct", price: 9800 }, { month: "Nov", price: 10200 }, { month: "Dec", price: 10500 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 80,  demand: 140 }, { month: "Feb", supply: 70,  demand: 135 },
      { month: "Mar", supply: 60,  demand: 130 }, { month: "Apr", supply: 55,  demand: 130 },
      { month: "May", supply: 50,  demand: 135 }, { month: "Jun", supply: 120, demand: 140 },
      { month: "Jul", supply: 280, demand: 145 },
    ],
  },

  "Moong (Green Gram)": {
    category: "Pulses", emoji: "🟢", color: "oklch(0.58 0.18 145)",
    kpis: { crop: "Moong (Green Gram)", location: "Rajasthan Region", recommendedMarket: "Jaipur APMC", expectedPrice: 8200, expectedProfit: 112000, confidence: 81, risk: "Medium" },
    markets: [
      { name: "Jaipur APMC",       distance: 55,  price: 8200, forecast:  5.4, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Kota Mandi",        distance: 180, price: 8150, forecast:  4.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Delhi Narela",      distance: 280, price: 8350, forecast:  7.2, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Indore APMC",       distance: 480, price: 8050, forecast:  2.1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Ahmedabad APMC",    distance: 620, price: 8100, forecast:  3.0, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Hyderabad Bowenpally", distance: 1050, price: 7900, forecast: -1.8, demand: "Low", risk: "High",  recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 58, delta: "+9%" },
      { name: "Arrival Shock",    level: "Medium", value: 64, delta: "+15%" },
      { name: "Weather Risk",     level: "High",   value: 71, delta: "+20%" },
      { name: "Transport Risk",   level: "Low",    value: 42, delta: "+2%" },
    ],
    forecast: buildForecast(8150, 28, 160),
    recommendation: {
      headline: "Sell 65% of Moong at Delhi Narela — highest bid across the north corridor.",
      market: "Delhi Narela", state: "Delhi", sell_pct: 65, hold_pct: 35, hold_days: 3,
      expected_revenue: 108550, confidence: 81,
      insights: [
        "Delhi Narela quoting ₹8,350/q — a 2% premium over Jaipur benchmark.",
        "Zaid (summer) crop arrivals lighter than expected — bullish demand signal.",
        "Weather-driven supply risk at 71/100 — Rajasthan crop facing heat stress.",
        "Processor demand from namkeen and dal mills supports price floor at ₹7,900.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 7800 }, { month: "Feb", price: 7900 }, { month: "Mar", price: 8100 },
      { month: "Apr", price: 8300 }, { month: "May", price: 8500 }, { month: "Jun", price: 8200 },
      { month: "Jul", price: 7900 }, { month: "Aug", price: 8100 }, { month: "Sep", price: 8400 },
      { month: "Oct", price: 8700 }, { month: "Nov", price: 8900 }, { month: "Dec", price: 8500 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 60,  demand: 110 }, { month: "Feb", supply: 50,  demand: 105 },
      { month: "Mar", supply: 120, demand: 100 }, { month: "Apr", supply: 200, demand: 105 },
      { month: "May", supply: 160, demand: 110 }, { month: "Jun", supply: 80,  demand: 115 },
      { month: "Jul", supply: 60,  demand: 120 },
    ],
  },

  "Masur (Lentil)": {
    category: "Pulses", emoji: "🟤", color: "oklch(0.58 0.13 35)",
    kpis: { crop: "Masur (Lentil)", location: "Uttar Pradesh Region", recommendedMarket: "Kanpur APMC", expectedPrice: 6800, expectedProfit: 98400, confidence: 79, risk: "Low" },
    markets: [
      { name: "Kanpur APMC",       distance: 70,  price: 6800, forecast:  3.8, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Lucknow Mandi",     distance: 120, price: 6780, forecast:  3.2, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Delhi Narela",      distance: 420, price: 6900, forecast:  5.1, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Indore APMC",       distance: 680, price: 6650, forecast:  1.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Patna APMC",        distance: 520, price: 6700, forecast:  2.1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Kolkata Koley",     distance: 920, price: 6580, forecast: -1.2, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 38, delta: "-2%" },
      { name: "Arrival Shock",    level: "Medium", value: 56, delta: "+9%" },
      { name: "Weather Risk",     level: "Low",    value: 28, delta: "-5%" },
      { name: "Transport Risk",   level: "Medium", value: 46, delta: "+3%" },
    ],
    forecast: buildForecast(6760, 18, 130),
    recommendation: {
      headline: "Sell 70% of Masur at Delhi Narela — best net realization in the UP-Delhi corridor.",
      market: "Delhi Narela", state: "Delhi", sell_pct: 70, hold_pct: 30, hold_days: 2,
      expected_revenue: 96600, confidence: 79,
      insights: [
        "Delhi Narela quoting ₹6,900/q — ₹100 premium over Kanpur benchmark.",
        "Canadian masur import quotas unchanged — domestic prices stable.",
        "Rabi harvest quality rated 'Good' — less price pressure from distress sales.",
        "Price volatility index at 38/100 — safest pulse for sell-now strategy.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 6400 }, { month: "Feb", price: 6500 }, { month: "Mar", price: 6700 },
      { month: "Apr", price: 6900 }, { month: "May", price: 7000 }, { month: "Jun", price: 6850 },
      { month: "Jul", price: 6700 }, { month: "Aug", price: 6600 }, { month: "Sep", price: 6700 },
      { month: "Oct", price: 6800 }, { month: "Nov", price: 6900 }, { month: "Dec", price: 6750 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 90,  demand: 130 }, { month: "Feb", supply: 280, demand: 135 },
      { month: "Mar", supply: 420, demand: 130 }, { month: "Apr", supply: 310, demand: 125 },
      { month: "May", supply: 180, demand: 130 }, { month: "Jun", supply: 110, demand: 135 },
      { month: "Jul", supply: 90,  demand: 140 },
    ],
  },

  // ── OILSEEDS ─────────────────────────────────────────────────────────────

  Mustard: {
    category: "Oilseeds", emoji: "🌼", color: "oklch(0.75 0.18 92)",
    kpis: { crop: "Mustard", location: "Rajasthan Region", recommendedMarket: "Kota APMC", expectedPrice: 5850, expectedProfit: 98200, confidence: 85, risk: "Low" },
    markets: [
      { name: "Kota APMC",         distance: 45,  price: 5850, forecast:  4.2, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Jaipur APMC",       distance: 165, price: 5820, forecast:  3.5, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Alwar Mandi",       distance: 195, price: 5840, forecast:  3.8, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Delhi Narela",      distance: 380, price: 5900, forecast:  5.1, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Bharatpur APMC",    distance: 230, price: 5780, forecast:  2.2, demand: "Medium", risk: "Low",    recommendation: "FAIR" },
      { name: "Indore APMC",       distance: 580, price: 5720, forecast: -0.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 31, delta: "-4%" },
      { name: "Arrival Shock",    level: "Low",    value: 42, delta: "+2%" },
      { name: "Weather Risk",     level: "Low",    value: 22, delta: "-8%" },
      { name: "Transport Risk",   level: "Low",    value: 35, delta: "+1%" },
    ],
    forecast: buildForecast(5810, 16, 110),
    recommendation: {
      headline: "Sell 75% of Mustard at Delhi Narela — edible oil demand surge lifts prices.",
      market: "Delhi Narela", state: "Delhi", sell_pct: 75, hold_pct: 25, hold_days: 2,
      expected_revenue: 110625, confidence: 85,
      insights: [
        "Delhi Narela quoting ₹5,900/q — edible oil manufacturers raising bids.",
        "Palm oil import prices elevated — shifts domestic demand to mustard oil.",
        "Rajasthan rabi crop quality rated 'Excellent' — premium for bold-grade seed.",
        "All risk indices below 45/100 — ideal sell window for next 72 hours.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 5600 }, { month: "Feb", price: 5700 }, { month: "Mar", price: 5850 },
      { month: "Apr", price: 5950 }, { month: "May", price: 5900 }, { month: "Jun", price: 5800 },
      { month: "Jul", price: 5750 }, { month: "Aug", price: 5800 }, { month: "Sep", price: 5850 },
      { month: "Oct", price: 5900 }, { month: "Nov", price: 5950 }, { month: "Dec", price: 5900 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 150, demand: 200 }, { month: "Feb", supply: 480, demand: 210 },
      { month: "Mar", supply: 620, demand: 220 }, { month: "Apr", supply: 420, demand: 215 },
      { month: "May", supply: 250, demand: 210 }, { month: "Jun", supply: 160, demand: 205 },
      { month: "Jul", supply: 130, demand: 200 },
    ],
  },

  Groundnut: {
    category: "Oilseeds", emoji: "🥜", color: "oklch(0.65 0.14 50)",
    kpis: { crop: "Groundnut", location: "Gujarat Region", recommendedMarket: "Rajkot APMC", expectedPrice: 5600, expectedProfit: 89600, confidence: 83, risk: "Low" },
    markets: [
      { name: "Rajkot APMC",       distance: 55,  price: 5600, forecast:  3.8, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Junagadh APMC",     distance: 120, price: 5580, forecast:  3.2, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Gondal Mandi",      distance: 80,  price: 5620, forecast:  4.1, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Saurashtra APMC",   distance: 160, price: 5550, forecast:  2.5, demand: "Medium", risk: "Low",    recommendation: "FAIR" },
      { name: "Ahmedabad APMC",    distance: 220, price: 5500, forecast:  1.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 560, price: 5450, forecast: -0.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 34, delta: "-3%" },
      { name: "Arrival Shock",    level: "Low",    value: 45, delta: "+5%" },
      { name: "Weather Risk",     level: "Medium", value: 52, delta: "+9%" },
      { name: "Transport Risk",   level: "Low",    value: 38, delta: "+2%" },
    ],
    forecast: buildForecast(5560, 14, 100),
    recommendation: {
      headline: "Sell 70% of Groundnut at Gondal — oil mill procurement at seasonal peak.",
      market: "Gondal Mandi", state: "Gujarat", sell_pct: 70, hold_pct: 30, hold_days: 3,
      expected_revenue: 98200, confidence: 83,
      insights: [
        "Gondal Mandi quoting ₹5,620/q — oil mill season procurement active.",
        "Bold variety commands ₹80-100 premium over J-11 grade — sort before sale.",
        "Export demand from Southeast Asia adds 4% to crushing unit bids.",
        "Monsoon soil moisture adequate — next rabi sowing on schedule.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 5300 }, { month: "Feb", price: 5350 }, { month: "Mar", price: 5400 },
      { month: "Apr", price: 5450 }, { month: "May", price: 5500 }, { month: "Jun", price: 5550 },
      { month: "Jul", price: 5600 }, { month: "Aug", price: 5650 }, { month: "Sep", price: 5700 },
      { month: "Oct", price: 5750 }, { month: "Nov", price: 5700 }, { month: "Dec", price: 5600 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 180, demand: 200 }, { month: "Feb", supply: 160, demand: 195 },
      { month: "Mar", supply: 140, demand: 190 }, { month: "Apr", supply: 120, demand: 185 },
      { month: "May", supply: 110, demand: 185 }, { month: "Jun", supply: 200, demand: 190 },
      { month: "Jul", supply: 380, demand: 200 },
    ],
  },

  Soyabean: {
    category: "Oilseeds", emoji: "🌿", color: "oklch(0.62 0.16 128)",
    kpis: { crop: "Soyabean", location: "Madhya Pradesh Region", recommendedMarket: "Indore APMC", expectedPrice: 4450, expectedProfit: 71200, confidence: 80, risk: "Medium" },
    markets: [
      { name: "Indore APMC",       distance: 60,  price: 4450, forecast:  3.5, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Ujjain APMC",       distance: 130, price: 4420, forecast:  2.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Nagpur APMC",       distance: 350, price: 4480, forecast:  4.2, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Latur APMC",        distance: 480, price: 4400, forecast:  1.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Akola APMC",        distance: 280, price: 4380, forecast:  1.1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Hyderabad Bowenpally", distance: 720, price: 4320, forecast: -1.5, demand: "Low",  risk: "High",  recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 55, delta: "+8%" },
      { name: "Arrival Shock",    level: "Medium", value: 62, delta: "+12%" },
      { name: "Weather Risk",     level: "Medium", value: 60, delta: "+11%" },
      { name: "Transport Risk",   level: "Medium", value: 47, delta: "+4%" },
    ],
    forecast: buildForecast(4420, 12, 85),
    recommendation: {
      headline: "Sell 60% of Soyabean at Nagpur — crushing units quoting above MSP.",
      market: "Nagpur APMC", state: "Maharashtra", sell_pct: 60, hold_pct: 40, hold_days: 4,
      expected_revenue: 80640, confidence: 80,
      insights: [
        "Nagpur APMC modal price ₹4,480/q — 1% above central pool MSP of ₹4,438.",
        "Brazilian soy meal competition easing — domestic meal margins improving.",
        "Kharif harvest arrival pace 15% slower than last year — bullish for price.",
        "Hold 40% for 4 days — NCDEX futures suggest further 2-3% upside.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 4200 }, { month: "Feb", price: 4250 }, { month: "Mar", price: 4300 },
      { month: "Apr", price: 4350 }, { month: "May", price: 4400 }, { month: "Jun", price: 4380 },
      { month: "Jul", price: 4300 }, { month: "Aug", price: 4250 }, { month: "Sep", price: 4400 },
      { month: "Oct", price: 4600 }, { month: "Nov", price: 4700 }, { month: "Dec", price: 4600 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 120, demand: 180 }, { month: "Feb", supply: 100, demand: 175 },
      { month: "Mar", supply: 85,  demand: 170 }, { month: "Apr", supply: 75,  demand: 170 },
      { month: "May", supply: 65,  demand: 175 }, { month: "Jun", supply: 90,  demand: 180 },
      { month: "Jul", supply: 250, demand: 190 },
    ],
  },

  Cotton: {
    category: "Cash Crops", emoji: "☁️", color: "oklch(0.68 0.10 260)",
    kpis: { crop: "Cotton", location: "Telangana Region", recommendedMarket: "Warangal APMC", expectedPrice: 7800, expectedProfit: 124800, confidence: 82, risk: "Medium" },
    markets: [
      { name: "Warangal APMC",     distance: 80,  price: 7800, forecast:  5.5, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Adilabad APMC",     distance: 160, price: 7750, forecast:  4.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Akola APMC",        distance: 240, price: 7820, forecast:  5.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Nanded APMC",       distance: 290, price: 7700, forecast:  3.2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Guntur APMC",       distance: 320, price: 7680, forecast:  2.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 680, price: 7600, forecast:  0.5, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 58, delta: "+10%" },
      { name: "Arrival Shock",    level: "High",   value: 70, delta: "+18%" },
      { name: "Weather Risk",     level: "Medium", value: 62, delta: "+14%" },
      { name: "Transport Risk",   level: "Medium", value: 50, delta: "+5%" },
    ],
    forecast: buildForecast(7760, 25, 150),
    recommendation: {
      headline: "Sell 55% of Cotton at Akola — gin & pressing units at full capacity.",
      market: "Akola APMC", state: "Maharashtra", sell_pct: 55, hold_pct: 45, hold_days: 5,
      expected_revenue: 128646, confidence: 82,
      insights: [
        "Akola APMC quoting ₹7,820/q — textile mill procurement at peak season.",
        "ICE cotton futures trending up +3.2% — global supply tightening signal.",
        "Arrival shock risk at 70/100 — large Vidarbha harvest arriving in 10 days.",
        "Hold 45% for 5 days — NCLT import duty review could push prices higher.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 7200 }, { month: "Feb", price: 7350 }, { month: "Mar", price: 7500 },
      { month: "Apr", price: 7700 }, { month: "May", price: 7900 }, { month: "Jun", price: 7800 },
      { month: "Jul", price: 7600 }, { month: "Aug", price: 7500 }, { month: "Sep", price: 7700 },
      { month: "Oct", price: 8000 }, { month: "Nov", price: 8200 }, { month: "Dec", price: 8000 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 220, demand: 240 }, { month: "Feb", supply: 180, demand: 235 },
      { month: "Mar", supply: 150, demand: 230 }, { month: "Apr", supply: 120, demand: 225 },
      { month: "May", supply: 100, demand: 225 }, { month: "Jun", supply: 90,  demand: 230 },
      { month: "Jul", supply: 150, demand: 240 },
    ],
  },

  // ── VEGETABLES ───────────────────────────────────────────────────────────

  Tomato: {
    category: "Vegetables", emoji: "🍅", color: "oklch(0.62 0.22 25)",
    kpis: { crop: "Tomato", location: "Andhra Pradesh Region", recommendedMarket: "Madanapalle APMC", expectedPrice: 2800, expectedProfit: 44800, confidence: 75, risk: "High" },
    markets: [
      { name: "Madanapalle APMC",  distance: 65,  price: 2800, forecast:  8.5, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Bangalore APMC",    distance: 280, price: 2750, forecast:  6.2, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Chennai Koyambedu", distance: 420, price: 2900, forecast:  11.2, demand: "High",  risk: "High",   recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 380, price: 2650, forecast: 4.8, demand: "Medium", risk: "High",  recommendation: "FAIR" },
      { name: "Pune APMC",         distance: 820, price: 2600, forecast:  3.2, demand: "Medium", risk: "High",   recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 900, price: 2520, forecast: -2.1, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "High",   value: 82, delta: "+28%" },
      { name: "Arrival Shock",    level: "High",   value: 76, delta: "+22%" },
      { name: "Weather Risk",     level: "High",   value: 68, delta: "+18%" },
      { name: "Transport Risk",   level: "Medium", value: 58, delta: "+9%" },
    ],
    forecast: buildForecast(2750, 35, 220),
    recommendation: {
      headline: "URGENT: Sell 80% of Tomato at Chennai — extreme price volatility window.",
      market: "Chennai Koyambedu", state: "Tamil Nadu", sell_pct: 80, hold_pct: 20, hold_days: 1,
      expected_revenue: 46400, confidence: 75,
      insights: [
        "Chennai Koyambedu quoting ₹2,900/q — highest in southern grid today.",
        "Tomato price volatility at 82/100 — sell immediately to lock in gains.",
        "Andhra Pradesh cold storage capacity only 30% — perishability risk critical.",
        "Price may correct 15-20% in 5 days as Nashik crop arrives in bulk.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 1800 }, { month: "Feb", price: 1500 }, { month: "Mar", price: 1200 },
      { month: "Apr", price: 2500 }, { month: "May", price: 3800 }, { month: "Jun", price: 4200 },
      { month: "Jul", price: 3500 }, { month: "Aug", price: 2800 }, { month: "Sep", price: 2200 },
      { month: "Oct", price: 1800 }, { month: "Nov", price: 1600 }, { month: "Dec", price: 1900 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 280, demand: 220 }, { month: "Feb", supply: 320, demand: 215 },
      { month: "Mar", supply: 380, demand: 210 }, { month: "Apr", supply: 240, demand: 215 },
      { month: "May", supply: 150, demand: 225 }, { month: "Jun", supply: 120, demand: 230 },
      { month: "Jul", supply: 180, demand: 235 },
    ],
  },

  Onion: {
    category: "Vegetables", emoji: "🧅", color: "oklch(0.68 0.15 58)",
    kpis: { crop: "Onion", location: "Maharashtra Region", recommendedMarket: "Lasalgaon APMC", expectedPrice: 2200, expectedProfit: 35200, confidence: 72, risk: "High" },
    markets: [
      { name: "Lasalgaon APMC",    distance: 40,  price: 2200, forecast:  9.1, demand: "High",   risk: "High",   recommendation: "BEST" },
      { name: "Pimpalgaon APMC",   distance: 70,  price: 2150, forecast:  7.5, demand: "High",   risk: "High",   recommendation: "GOOD" },
      { name: "Pune APMC",         distance: 180, price: 2280, forecast:  11.5, demand: "High",  risk: "High",   recommendation: "GOOD" },
      { name: "Mumbai APMC",       distance: 280, price: 2350, forecast:  14.2, demand: "High",  risk: "High",   recommendation: "GOOD" },
      { name: "Delhi Azadpur",     distance: 1400, price: 2800, forecast: 18.5, demand: "High",  risk: "High",   recommendation: "FAIR" },
      { name: "Chennai Koyambedu", distance: 1200, price: 2600, forecast: 15.2, demand: "Medium", risk: "High",  recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "High",   value: 88, delta: "+35%" },
      { name: "Arrival Shock",    level: "High",   value: 80, delta: "+28%" },
      { name: "Weather Risk",     level: "High",   value: 72, delta: "+22%" },
      { name: "Transport Risk",   level: "High",   value: 65, delta: "+18%" },
    ],
    forecast: buildForecast(2150, 42, 280),
    recommendation: {
      headline: "SELL NOW — Onion prices spiking; export ban risk in 7-10 days.",
      market: "Delhi Azadpur", state: "Delhi", sell_pct: 85, hold_pct: 15, hold_days: 1,
      expected_revenue: 47600, confidence: 72,
      insights: [
        "Delhi Azadpur quoting ₹2,800/q — city retail already at ₹60-70/kg.",
        "Government may impose export restrictions within 7-10 days — act now.",
        "Kharif onion crop damage in Nashik districts — supply shortfall confirmed.",
        "Price volatility at 88/100 — highest risk vegetable in current market.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 1500 }, { month: "Feb", price: 1200 }, { month: "Mar", price: 1000 },
      { month: "Apr", price: 1800 }, { month: "May", price: 2500 }, { month: "Jun", price: 3200 },
      { month: "Jul", price: 4000 }, { month: "Aug", price: 3500 }, { month: "Sep", price: 2800 },
      { month: "Oct", price: 2200 }, { month: "Nov", price: 1800 }, { month: "Dec", price: 1600 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 380, demand: 260 }, { month: "Feb", supply: 420, demand: 255 },
      { month: "Mar", supply: 480, demand: 250 }, { month: "Apr", supply: 280, demand: 255 },
      { month: "May", supply: 160, demand: 265 }, { month: "Jun", supply: 110, demand: 275 },
      { month: "Jul", supply: 85,  demand: 285 },
    ],
  },

  Potato: {
    category: "Vegetables", emoji: "🥔", color: "oklch(0.65 0.12 82)",
    kpis: { crop: "Potato", location: "Uttar Pradesh Region", recommendedMarket: "Agra APMC", expectedPrice: 1450, expectedProfit: 26100, confidence: 76, risk: "Medium" },
    markets: [
      { name: "Agra APMC",         distance: 55,  price: 1450, forecast:  4.2, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Mathura Mandi",     distance: 80,  price: 1430, forecast:  3.5, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Delhi Azadpur",     distance: 220, price: 1520, forecast:  6.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Kanpur APMC",       distance: 280, price: 1400, forecast:  2.1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Lucknow Mandi",     distance: 320, price: 1420, forecast:  2.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Kolkata Koley",     distance: 1200, price: 1580, forecast: 8.1, demand: "Medium", risk: "High",   recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 52, delta: "+7%" },
      { name: "Arrival Shock",    level: "Medium", value: 58, delta: "+11%" },
      { name: "Weather Risk",     level: "Low",    value: 30, delta: "-4%" },
      { name: "Transport Risk",   level: "Medium", value: 44, delta: "+3%" },
    ],
    forecast: buildForecast(1430, 10, 80),
    recommendation: {
      headline: "Sell 70% of Potato at Delhi Azadpur — chip factory procurement active.",
      market: "Delhi Azadpur", state: "Delhi", sell_pct: 70, hold_pct: 30, hold_days: 3,
      expected_revenue: 26600, confidence: 76,
      insights: [
        "Delhi Azadpur modal price ₹1,520/q — Lay's and Pepsico procurement active.",
        "Cold storage inventory at 68% — below last year's 82% — bullish signal.",
        "Western UP crop quality rated 'Good' — chipping variety at premium.",
        "Transport cost manageable at ₹330 for 220 km — net realization strong.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 1200 }, { month: "Feb", price: 1100 }, { month: "Mar", price: 1050 },
      { month: "Apr", price: 1150 }, { month: "May", price: 1300 }, { month: "Jun", price: 1450 },
      { month: "Jul", price: 1600 }, { month: "Aug", price: 1550 }, { month: "Sep", price: 1500 },
      { month: "Oct", price: 1400 }, { month: "Nov", price: 1300 }, { month: "Dec", price: 1250 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 480, demand: 310 }, { month: "Feb", supply: 520, demand: 305 },
      { month: "Mar", supply: 580, demand: 300 }, { month: "Apr", supply: 380, demand: 300 },
      { month: "May", supply: 220, demand: 305 }, { month: "Jun", supply: 150, demand: 315 },
      { month: "Jul", supply: 120, demand: 325 },
    ],
  },

  "Green Chilli": {
    category: "Vegetables", emoji: "🌶️", color: "oklch(0.60 0.23 145)",
    kpis: { crop: "Green Chilli", location: "Andhra Pradesh Region", recommendedMarket: "Guntur APMC", expectedPrice: 5200, expectedProfit: 73600, confidence: 70, risk: "High" },
    markets: [
      { name: "Guntur APMC",       distance: 45,  price: 5200, forecast:  12.5, demand: "High",  risk: "High",   recommendation: "BEST" },
      { name: "Warangal APMC",     distance: 180, price: 5050, forecast:  9.8, demand: "High",   risk: "High",   recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 280, price: 5300, forecast: 14.2, demand: "High", risk: "High",  recommendation: "GOOD" },
      { name: "Chennai Koyambedu", distance: 520, price: 4900, forecast:  6.5, demand: "Medium", risk: "High",   recommendation: "FAIR" },
      { name: "Bangalore APMC",    distance: 560, price: 4800, forecast:  5.1, demand: "Medium", risk: "High",   recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 920, price: 4600, forecast: -1.8, demand: "Low",    risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "High",   value: 85, delta: "+32%" },
      { name: "Arrival Shock",    level: "High",   value: 78, delta: "+25%" },
      { name: "Weather Risk",     level: "High",   value: 71, delta: "+20%" },
      { name: "Transport Risk",   level: "High",   value: 62, delta: "+15%" },
    ],
    forecast: buildForecast(5100, 55, 350),
    recommendation: {
      headline: "Sell 85% of Green Chilli NOW — extreme perishability, peak price today.",
      market: "Hyderabad Bowenpally", state: "Telangana", sell_pct: 85, hold_pct: 15, hold_days: 1,
      expected_revenue: 90100, confidence: 70,
      insights: [
        "Hyderabad Bowenpally at ₹5,300/q — pickle and spice processors bidding aggressively.",
        "Grade A chilli commands 20-25% premium — segregate before bringing to mandi.",
        "Shelf life critical — chilli prices can swing ±40% in 72 hours.",
        "Guntur APMC 5-day average confirms bullish cycle — sell immediately.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 3500 }, { month: "Feb", price: 3200 }, { month: "Mar", price: 2800 },
      { month: "Apr", price: 3500 }, { month: "May", price: 4500 }, { month: "Jun", price: 5200 },
      { month: "Jul", price: 6500 }, { month: "Aug", price: 7000 }, { month: "Sep", price: 6000 },
      { month: "Oct", price: 4500 }, { month: "Nov", price: 3800 }, { month: "Dec", price: 3500 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 220, demand: 180 }, { month: "Feb", supply: 280, demand: 185 },
      { month: "Mar", supply: 350, demand: 190 }, { month: "Apr", supply: 250, demand: 195 },
      { month: "May", supply: 150, demand: 200 }, { month: "Jun", supply: 100, demand: 210 },
      { month: "Jul", supply: 80,  demand: 220 },
    ],
  },

  Garlic: {
    category: "Vegetables", emoji: "🧄", color: "oklch(0.72 0.06 280)",
    kpis: { crop: "Garlic", location: "Madhya Pradesh Region", recommendedMarket: "Neemuch APMC", expectedPrice: 14500, expectedProfit: 203000, confidence: 78, risk: "Medium" },
    markets: [
      { name: "Neemuch APMC",      distance: 50,  price: 14500, forecast:  6.2, demand: "High",  risk: "Medium", recommendation: "BEST" },
      { name: "Mandsaur APMC",     distance: 80,  price: 14200, forecast:  4.8, demand: "High",  risk: "Medium", recommendation: "GOOD" },
      { name: "Indore APMC",       distance: 180, price: 15000, forecast:  8.5, demand: "High",  risk: "Medium", recommendation: "GOOD" },
      { name: "Delhi Narela",      distance: 580, price: 15500, forecast:  10.2, demand: "High", risk: "Medium", recommendation: "GOOD" },
      { name: "Ahmedabad APMC",    distance: 420, price: 14000, forecast:  3.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 560, price: 13800, forecast:  2.1, demand: "Medium", risk: "High",  recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 60, delta: "+12%" },
      { name: "Arrival Shock",    level: "Medium", value: 65, delta: "+14%" },
      { name: "Weather Risk",     level: "Low",    value: 35, delta: "-5%" },
      { name: "Transport Risk",   level: "Medium", value: 50, delta: "+6%" },
    ],
    forecast: buildForecast(14200, 80, 400),
    recommendation: {
      headline: "Sell 65% of Garlic at Delhi Narela — export demand surge from Southeast Asia.",
      market: "Delhi Narela", state: "Delhi", sell_pct: 65, hold_pct: 35, hold_days: 4,
      expected_revenue: 201500, confidence: 78,
      insights: [
        "Delhi Narela quoting ₹15,500/q — export packing units aggressively procuring.",
        "China garlic crop shortfall — India capturing significant export opportunity.",
        "Neemuch variety commands 8-10% premium in global markets for pungency.",
        "Storage up to 45 days feasible — hold 35% for potential export price rally.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 12000 }, { month: "Feb", price: 12500 }, { month: "Mar", price: 13000 },
      { month: "Apr", price: 14000 }, { month: "May", price: 15000 }, { month: "Jun", price: 14500 },
      { month: "Jul", price: 13500 }, { month: "Aug", price: 13000 }, { month: "Sep", price: 13500 },
      { month: "Oct", price: 14000 }, { month: "Nov", price: 14500 }, { month: "Dec", price: 13500 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 80,  demand: 120 }, { month: "Feb", supply: 180, demand: 115 },
      { month: "Mar", supply: 350, demand: 110 }, { month: "Apr", supply: 280, demand: 115 },
      { month: "May", supply: 180, demand: 120 }, { month: "Jun", supply: 110, demand: 125 },
      { month: "Jul", supply: 85,  demand: 130 },
    ],
  },

  Ginger: {
    category: "Vegetables", emoji: "🫚", color: "oklch(0.68 0.14 75)",
    kpis: { crop: "Ginger", location: "Kerala Region", recommendedMarket: "Ernakulam APMC", expectedPrice: 6800, expectedProfit: 95200, confidence: 74, risk: "Medium" },
    markets: [
      { name: "Ernakulam APMC",    distance: 60,  price: 6800, forecast:  5.8, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Kozhikode APMC",    distance: 140, price: 6750, forecast:  4.9, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Bangalore APMC",    distance: 420, price: 7100, forecast:  9.2, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 620, price: 6900, forecast: 7.1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 1100, price: 7200, forecast: 11.5, demand: "Medium", risk: "High",  recommendation: "FAIR" },
      { name: "Delhi Narela",      distance: 2100, price: 7400, forecast: 13.8, demand: "Low",   risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 62, delta: "+12%" },
      { name: "Arrival Shock",    level: "Medium", value: 58, delta: "+9%" },
      { name: "Weather Risk",     level: "High",   value: 74, delta: "+22%" },
      { name: "Transport Risk",   level: "Medium", value: 55, delta: "+8%" },
    ],
    forecast: buildForecast(6750, 22, 200),
    recommendation: {
      headline: "Sell 65% of Ginger at Bangalore — spice processors at season peak bid.",
      market: "Bangalore APMC", state: "Karnataka", sell_pct: 65, hold_pct: 35, hold_days: 3,
      expected_revenue: 109525, confidence: 74,
      insights: [
        "Bangalore APMC modal price ₹7,100/q — oleoresin extractors bidding premium.",
        "Kerala monsoon intensity above normal — fresh ginger supply may tighten.",
        "Export demand from China and Middle East adds 12% to processor bids.",
        "Dry ginger conversion ratio 7:1 — check value-addition feasibility.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 5500 }, { month: "Feb", price: 5800 }, { month: "Mar", price: 6200 },
      { month: "Apr", price: 6500 }, { month: "May", price: 6800 }, { month: "Jun", price: 7000 },
      { month: "Jul", price: 7200 }, { month: "Aug", price: 7000 }, { month: "Sep", price: 6800 },
      { month: "Oct", price: 6500 }, { month: "Nov", price: 6200 }, { month: "Dec", price: 5800 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 60,  demand: 100 }, { month: "Feb", supply: 55,  demand: 98 },
      { month: "Mar", supply: 50,  demand: 95 },  { month: "Apr", supply: 70,  demand: 95 },
      { month: "May", supply: 120, demand: 100 }, { month: "Jun", supply: 180, demand: 105 },
      { month: "Jul", supply: 250, demand: 110 },
    ],
  },

  "Bhindi (Okra)": {
    category: "Vegetables", emoji: "🌿", color: "oklch(0.52 0.18 155)",
    kpis: { crop: "Bhindi (Okra)", location: "Maharashtra Region", recommendedMarket: "Pune APMC", expectedPrice: 2600, expectedProfit: 36400, confidence: 71, risk: "High" },
    markets: [
      { name: "Pune APMC",         distance: 50,  price: 2600, forecast:  7.2, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Mumbai APMC",       distance: 180, price: 2750, forecast:  11.8, demand: "High",  risk: "High",   recommendation: "GOOD" },
      { name: "Nashik APMC",       distance: 120, price: 2550, forecast:  5.5, demand: "Medium", risk: "Medium", recommendation: "GOOD" },
      { name: "Bangalore APMC",    distance: 840, price: 2800, forecast:  12.5, demand: "High",  risk: "High",   recommendation: "FAIR" },
      { name: "Hyderabad Bowenpally", distance: 560, price: 2500, forecast: 4.2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Chennai Koyambedu", distance: 1150, price: 2650, forecast: 9.1, demand: "Medium", risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "High",   value: 79, delta: "+25%" },
      { name: "Arrival Shock",    level: "High",   value: 72, delta: "+20%" },
      { name: "Weather Risk",     level: "Medium", value: 60, delta: "+12%" },
      { name: "Transport Risk",   level: "High",   value: 68, delta: "+18%" },
    ],
    forecast: buildForecast(2580, 28, 200),
    recommendation: {
      headline: "Sell 85% of Bhindi within 24h — extreme perishability, Mumbai premium available.",
      market: "Mumbai APMC", state: "Maharashtra", sell_pct: 85, hold_pct: 15, hold_days: 1,
      expected_revenue: 46750, confidence: 71,
      insights: [
        "Mumbai APMC quoting ₹2,750/q — hotel and restaurant demand driving premium.",
        "Bhindi shelf life 2-3 days max — immediate sale mandatory to prevent losses.",
        "Transport via refrigerated vehicle adds ₹180/q but protects 15% quality loss.",
        "Monsoon season demand peaks — sell now before supply surge from Nashik.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 2000 }, { month: "Feb", price: 2200 }, { month: "Mar", price: 2500 },
      { month: "Apr", price: 2800 }, { month: "May", price: 3200 }, { month: "Jun", price: 3000 },
      { month: "Jul", price: 2600 }, { month: "Aug", price: 2400 }, { month: "Sep", price: 2300 },
      { month: "Oct", price: 2100 }, { month: "Nov", price: 1900 }, { month: "Dec", price: 1800 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 120, demand: 140 }, { month: "Feb", supply: 140, demand: 145 },
      { month: "Mar", supply: 180, demand: 150 }, { month: "Apr", supply: 220, demand: 155 },
      { month: "May", supply: 260, demand: 165 }, { month: "Jun", supply: 280, demand: 170 },
      { month: "Jul", supply: 240, demand: 165 },
    ],
  },

  // ── FRUITS ───────────────────────────────────────────────────────────────

  Mango: {
    category: "Fruits", emoji: "🥭", color: "oklch(0.75 0.18 72)",
    kpis: { crop: "Mango", location: "Andhra Pradesh Region", recommendedMarket: "Krishnapatnam Port APMC", expectedPrice: 5800, expectedProfit: 87000, confidence: 76, risk: "Medium" },
    markets: [
      { name: "Krishnapatnam APMC", distance: 80, price: 5800, forecast: 8.2, demand: "High",   risk: "Medium", recommendation: "BEST" },
      { name: "Bangalore APMC",    distance: 420, price: 6200, forecast: 12.5, demand: "High",  risk: "Medium", recommendation: "GOOD" },
      { name: "Chennai Koyambedu", distance: 680, price: 6500, forecast: 15.8, demand: "High",  risk: "High",   recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 380, price: 5600, forecast: 6.1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 1100, price: 6800, forecast: 18.5, demand: "High", risk: "High",   recommendation: "FAIR" },
      { name: "Delhi Azadpur",     distance: 2100, price: 7200, forecast: 22.1, demand: "High", risk: "High",   recommendation: "AVOID" },
    ],
    risks: [
      { name: "Price Volatility", level: "Medium", value: 65, delta: "+14%" },
      { name: "Arrival Shock",    level: "High",   value: 72, delta: "+20%" },
      { name: "Weather Risk",     level: "High",   value: 68, delta: "+18%" },
      { name: "Transport Risk",   level: "High",   value: 70, delta: "+22%" },
    ],
    forecast: buildForecast(5750, 45, 280),
    recommendation: {
      headline: "Sell 70% of Mango at Chennai — peak summer demand, transport window open.",
      market: "Chennai Koyambedu", state: "Tamil Nadu", sell_pct: 70, hold_pct: 30, hold_days: 2,
      expected_revenue: 91000, confidence: 76,
      insights: [
        "Chennai Koyambedu quoting ₹6,500/q — Alphonso and Banginapalli varieties premium.",
        "Mango season peak week — act now before export-quality sorting begins.",
        "Pre-cooling before dispatch adds ₹200/q cost but prevents 25% transit loss.",
        "Export containers available for UAE and Malaysia — contact exporter directly.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 0 },    { month: "Feb", price: 0 },    { month: "Mar", price: 3500 },
      { month: "Apr", price: 5000 }, { month: "May", price: 6500 }, { month: "Jun", price: 5800 },
      { month: "Jul", price: 4200 }, { month: "Aug", price: 3000 }, { month: "Sep", price: 0 },
      { month: "Oct", price: 0 },    { month: "Nov", price: 0 },    { month: "Dec", price: 0 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 0,   demand: 0 },   { month: "Feb", supply: 20,  demand: 80 },
      { month: "Mar", supply: 120, demand: 180 }, { month: "Apr", supply: 380, demand: 280 },
      { month: "May", supply: 520, demand: 350 }, { month: "Jun", supply: 380, demand: 280 },
      { month: "Jul", supply: 180, demand: 200 },
    ],
  },

  Banana: {
    category: "Fruits", emoji: "🍌", color: "oklch(0.80 0.18 95)",
    kpis: { crop: "Banana", location: "Tamil Nadu Region", recommendedMarket: "Trichy APMC", expectedPrice: 1800, expectedProfit: 25200, confidence: 78, risk: "Low" },
    markets: [
      { name: "Trichy APMC",       distance: 50,  price: 1800, forecast:  3.5, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Madurai APMC",      distance: 140, price: 1780, forecast:  2.8, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Chennai Koyambedu", distance: 320, price: 1850, forecast:  4.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Bangalore APMC",    distance: 480, price: 1900, forecast:  5.8, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Hyderabad Bowenpally", distance: 680, price: 1820, forecast: 3.2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 1280, price: 1950, forecast: 7.2, demand: "Medium", risk: "High",   recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 35, delta: "-5%" },
      { name: "Arrival Shock",    level: "Low",    value: 42, delta: "+3%" },
      { name: "Weather Risk",     level: "Medium", value: 55, delta: "+10%" },
      { name: "Transport Risk",   level: "Medium", value: 58, delta: "+9%" },
    ],
    forecast: buildForecast(1780, 8, 65),
    recommendation: {
      headline: "Sell 70% of Banana at Bangalore — steady demand, minimal spoilage risk.",
      market: "Bangalore APMC", state: "Karnataka", sell_pct: 70, hold_pct: 30, hold_days: 3,
      expected_revenue: 26600, confidence: 78,
      insights: [
        "Bangalore APMC quoting ₹1,900/q — hotel and hospital supply chains active.",
        "Nendran variety commands 35% premium — separate before dispatch.",
        "Transit time Trichy-Bangalore is 6-7 hours — ripening risk minimal.",
        "Cyclone Hamoon's aftermath cleared — transport corridors stable.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 1700 }, { month: "Feb", price: 1680 }, { month: "Mar", price: 1720 },
      { month: "Apr", price: 1800 }, { month: "May", price: 1900 }, { month: "Jun", price: 1850 },
      { month: "Jul", price: 1800 }, { month: "Aug", price: 1780 }, { month: "Sep", price: 1800 },
      { month: "Oct", price: 1850 }, { month: "Nov", price: 1900 }, { month: "Dec", price: 1780 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 220, demand: 200 }, { month: "Feb", supply: 210, demand: 198 },
      { month: "Mar", supply: 225, demand: 205 }, { month: "Apr", supply: 240, demand: 215 },
      { month: "May", supply: 260, demand: 225 }, { month: "Jun", supply: 250, demand: 220 },
      { month: "Jul", supply: 240, demand: 215 },
    ],
  },

  Apple: {
    category: "Fruits", emoji: "🍎", color: "oklch(0.58 0.22 20)",
    kpis: { crop: "Apple", location: "Himachal Pradesh Region", recommendedMarket: "Shimla APMC", expectedPrice: 8500, expectedProfit: 127500, confidence: 81, risk: "Medium" },
    markets: [
      { name: "Shimla APMC",       distance: 40,  price: 8500, forecast:  5.2, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Parwanoo Mandi",    distance: 85,  price: 8350, forecast:  4.1, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Delhi Azadpur",     distance: 380, price: 9200, forecast:  9.5, demand: "High",   risk: "Medium", recommendation: "GOOD" },
      { name: "Chandigarh APMC",   distance: 120, price: 8600, forecast:  5.8, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Jalandhar APMC",    distance: 250, price: 8400, forecast:  4.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Mumbai APMC",       distance: 1580, price: 9800, forecast: 14.2, demand: "High",  risk: "High",   recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 40, delta: "-2%" },
      { name: "Arrival Shock",    level: "Medium", value: 55, delta: "+8%" },
      { name: "Weather Risk",     level: "Medium", value: 62, delta: "+14%" },
      { name: "Transport Risk",   level: "Medium", value: 52, delta: "+6%" },
    ],
    forecast: buildForecast(8400, 30, 250),
    recommendation: {
      headline: "Sell 65% of Apple at Delhi Azadpur — premium Fuji variety bids opening.",
      market: "Delhi Azadpur", state: "Delhi", sell_pct: 65, hold_pct: 35, hold_days: 4,
      expected_revenue: 149500, confidence: 81,
      insights: [
        "Delhi Azadpur quoting ₹9,200/q — festival season premium in full effect.",
        "Royal Delicious and Fuji grades fetch 20-30% above market average.",
        "CA (Controlled Atmosphere) storage capacity booking filling up fast.",
        "Nashik apple imports down 15% — domestic Himachal variety at advantage.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 7500 }, { month: "Feb", price: 8000 }, { month: "Mar", price: 9000 },
      { month: "Apr", price: 10000 }, { month: "May", price: 11000 }, { month: "Jun", price: 10500 },
      { month: "Jul", price: 8500 }, { month: "Aug", price: 7500 }, { month: "Sep", price: 8000 },
      { month: "Oct", price: 9000 }, { month: "Nov", price: 10000 }, { month: "Dec", price: 9500 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 80,  demand: 150 }, { month: "Feb", supply: 70,  demand: 145 },
      { month: "Mar", supply: 60,  demand: 140 }, { month: "Apr", supply: 55,  demand: 140 },
      { month: "May", supply: 50,  demand: 145 }, { month: "Jun", supply: 180, demand: 155 },
      { month: "Jul", supply: 480, demand: 165 },
    ],
  },

  // ── CASH CROPS ───────────────────────────────────────────────────────────

  "Gur (Jaggery)": {
    category: "Cash Crops", emoji: "🟫", color: "oklch(0.60 0.14 42)",
    kpis: { crop: "Gur (Jaggery)", location: "Uttar Pradesh Region", recommendedMarket: "Muzaffarnagar APMC", expectedPrice: 4200, expectedProfit: 67200, confidence: 80, risk: "Low" },
    markets: [
      { name: "Muzaffarnagar APMC", distance: 40, price: 4200, forecast: 4.5, demand: "High",   risk: "Low",    recommendation: "BEST" },
      { name: "Hapur APMC",        distance: 80,  price: 4180, forecast:  3.8, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Delhi Narela",      distance: 120, price: 4350, forecast:  6.2, demand: "High",   risk: "Low",    recommendation: "GOOD" },
      { name: "Kanpur APMC",       distance: 350, price: 4100, forecast:  2.1, demand: "Medium", risk: "Low",    recommendation: "FAIR" },
      { name: "Lucknow Mandi",     distance: 400, price: 4120, forecast:  2.5, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
      { name: "Kolkata Koley",     distance: 1180, price: 4450, forecast: 7.8, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
    ],
    risks: [
      { name: "Price Volatility", level: "Low",    value: 30, delta: "-5%" },
      { name: "Arrival Shock",    level: "Low",    value: 38, delta: "+2%" },
      { name: "Weather Risk",     level: "Low",    value: 25, delta: "-8%" },
      { name: "Transport Risk",   level: "Low",    value: 32, delta: "+1%" },
    ],
    forecast: buildForecast(4180, 12, 80),
    recommendation: {
      headline: "Sell 75% of Jaggery at Delhi Narela — wedding season confectionery demand.",
      market: "Delhi Narela", state: "Delhi", sell_pct: 75, hold_pct: 25, hold_days: 2,
      expected_revenue: 97875, confidence: 80,
      insights: [
        "Delhi Narela quoting ₹4,350/q — sweet manufacturers at peak procurement.",
        "Jaggery block (desi gur) commands 12% premium over granulated variety.",
        "UP crushing season 85% complete — supply will tighten over next 30 days.",
        "All risk indices below 40/100 — safest sell opportunity across all commodities.",
      ],
    },
    seasonTrend: [
      { month: "Jan", price: 4300 }, { month: "Feb", price: 4400 }, { month: "Mar", price: 4200 },
      { month: "Apr", price: 4000 }, { month: "May", price: 3900 }, { month: "Jun", price: 3850 },
      { month: "Jul", price: 3900 }, { month: "Aug", price: 4000 }, { month: "Sep", price: 4100 },
      { month: "Oct", price: 4200 }, { month: "Nov", price: 4400 }, { month: "Dec", price: 4500 },
    ],
    supplyDemand: [
      { month: "Jan", supply: 380, demand: 280 }, { month: "Feb", supply: 420, demand: 275 },
      { month: "Mar", supply: 360, demand: 270 }, { month: "Apr", supply: 250, demand: 270 },
      { month: "May", supply: 180, demand: 275 }, { month: "Jun", supply: 140, demand: 280 },
      { month: "Jul", supply: 120, demand: 285 },
    ],
  },
};

// ── Crop list for selectors ───────────────────────────────────────────────
export const CROP_LIST = Object.keys(CROP_CATALOGUE);

export const CROPS_BY_CATEGORY = Object.entries(CROP_CATALOGUE).reduce(
  (acc, [name, data]) => {
    if (!acc[data.category]) acc[data.category] = [];
    acc[data.category].push(name);
    return acc;
  },
  {} as Record<CropCategory, string[]>,
);

// ── Default export aliases (used for backward compat) ────────────────────
export const DEFAULT_CROP = "Wheat";

export const kpis = {
  crop: CROP_CATALOGUE[DEFAULT_CROP].kpis.crop,
  location: CROP_CATALOGUE[DEFAULT_CROP].kpis.location,
  recommendedMarket: CROP_CATALOGUE[DEFAULT_CROP].kpis.recommendedMarket,
  expectedPrice: CROP_CATALOGUE[DEFAULT_CROP].kpis.expectedPrice,
  expectedProfit: CROP_CATALOGUE[DEFAULT_CROP].kpis.expectedProfit,
  confidence: CROP_CATALOGUE[DEFAULT_CROP].kpis.confidence,
  risk: CROP_CATALOGUE[DEFAULT_CROP].kpis.risk,
};

export const priceForecast = CROP_CATALOGUE[DEFAULT_CROP].forecast;
export const markets        = CROP_CATALOGUE[DEFAULT_CROP].markets;
export const risks          = CROP_CATALOGUE[DEFAULT_CROP].risks;
export const recommendation = CROP_CATALOGUE[DEFAULT_CROP].recommendation;

export const riskTimeline = [
  { day: "Mon", price: 28, arrival: 48, weather: 18, transport: 40 },
  { day: "Tue", price: 30, arrival: 50, weather: 16, transport: 41 },
  { day: "Wed", price: 29, arrival: 52, weather: 19, transport: 43 },
  { day: "Thu", price: 32, arrival: 55, weather: 17, transport: 44 },
  { day: "Fri", price: 28, arrival: 51, weather: 20, transport: 43 },
  { day: "Sat", price: 26, arrival: 49, weather: 22, transport: 42 },
  { day: "Sun", price: 28, arrival: 52, weather: 18, transport: 43 },
];

export const supplyDemand = CROP_CATALOGUE[DEFAULT_CROP].supplyDemand;
export const seasonTrend  = CROP_CATALOGUE[DEFAULT_CROP].seasonTrend;

export const reports = [
  { name: "Weekly Multi-Crop Market Report",   type: "Market",   date: "Jun 12, 2025", size: "2.8 MB" },
  { name: "APMC Price Forecast — All Crops",   type: "Forecast", date: "Jun 10, 2025", size: "2.1 MB" },
  { name: "Supply Risk Summary Q2 2025",       type: "Risk",     date: "Jun 09, 2025", size: "1.4 MB" },
  { name: "Crop Production Intelligence 2025", type: "Supply",   date: "Jun 07, 2025", size: "3.5 MB" },
  { name: "Pulse Market Outlook — Kharif",     type: "Market",   date: "Jun 05, 2025", size: "1.2 MB" },
  { name: "Oilseed Price Corridor Analysis",   type: "Forecast", date: "Jun 03, 2025", size: "1.8 MB" },
];
