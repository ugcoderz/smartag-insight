import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Building2, AlertTriangle, CloudRain, TrendingDown, TrendingUp,
  ArrowRight, CheckCircle2, Search, Download, RefreshCw,
  MapPin, Truck, Users, Store, Zap, ShieldAlert, BarChart3,
  FileText, ChevronDown, ChevronUp, Leaf, Package,
  Calendar, Activity, Target, AlertCircle, Wheat,
} from "lucide-react";
import { AppShell } from "@/components/shell";
import { cn } from "@/lib/utils";
import { usePageShell } from "@/lib/use-page-shell";
import { GovContextStrip } from "@/components/gov/gov-context-strip";
import { enterGovPortal } from "@/lib/auth";

export const Route = createFileRoute("/government")({
  head: () => ({
    meta: [{ title: "Gov/FPO Command Center · SmartAg Ops" }],
  }),
  component: GovernmentCommandCenter,
});

// ── Mock Data ─────────────────────────────────────────────────────────────

const REGIONS = ["Tamil Nadu", "Maharashtra", "Uttar Pradesh", "Punjab", "Karnataka"];
const CROPS_LIST = ["All Crops", "Tomato", "Onion", "Rice", "Wheat", "Cotton", "Maize"];

const KPI_DATA = [
  {
    id: "markets",
    label: "Total Markets Monitored",
    value: "245",
    unit: "Markets",
    icon: Store,
    trend: "+12",
    trendUp: true,
    color: "oklch(0.44 0.18 250)",
    bg: "oklch(0.44 0.18 250)/10",
    context: "Across 8 states",
    spark: [30, 38, 35, 42, 40, 48, 52, 58, 55, 62, 60, 68],
  },
  {
    id: "crops",
    label: "Active Crops",
    value: "68",
    unit: "Crops",
    icon: Leaf,
    trend: "+5",
    trendUp: true,
    color: "oklch(0.53 0.18 160)",
    bg: "oklch(0.53 0.18 160)/10",
    context: "Seasonal varieties",
    spark: [45, 48, 52, 50, 55, 58, 60, 62, 65, 64, 66, 68],
  },
  {
    id: "arrival",
    label: "Total Daily Arrival",
    value: "42,500",
    unit: "Tons",
    icon: Package,
    trend: "+8%",
    trendUp: true,
    color: "oklch(0.65 0.16 68)",
    bg: "oklch(0.65 0.16 68)/10",
    context: "vs yesterday",
    spark: [30, 32, 29, 35, 38, 36, 40, 38, 42, 44, 43, 45],
  },
  {
    id: "stability",
    label: "Supply Stability Index",
    value: "87",
    unit: "%",
    icon: Activity,
    trend: "+3%",
    trendUp: true,
    color: "oklch(0.53 0.18 160)",
    bg: "oklch(0.53 0.18 160)/10",
    context: "Regional average",
    spark: [75, 78, 80, 79, 82, 84, 83, 85, 86, 87, 87, 87],
  },
  {
    id: "risk",
    label: "Market Risk Level",
    value: "Medium",
    unit: "",
    icon: ShieldAlert,
    trend: "Stable",
    trendUp: null,
    color: "oklch(0.64 0.17 68)",
    bg: "oklch(0.64 0.17 68)/10",
    context: "5 high-risk zones",
    spark: [20, 25, 30, 28, 35, 40, 38, 42, 40, 38, 35, 35],
  },
  {
    id: "revenue",
    label: "Revenue Impact",
    value: "+18",
    unit: "%",
    icon: TrendingUp,
    trend: "vs last month",
    trendUp: true,
    color: "oklch(0.53 0.18 160)",
    bg: "oklch(0.53 0.18 160)/10",
    context: "MoM growth",
    spark: [5, 8, 10, 12, 9, 14, 16, 15, 17, 16, 18, 18],
  },
];

const MARKET_LOCATIONS = [
  { id: 1, name: "Chennai Market", state: "TN", price: 2600, risk: "LOW", x: 62, y: 72, lat: 13.0827, lng: 80.2707, arrival: "High", demand: "Very High" },
  { id: 2, name: "Madurai Market", state: "TN", price: 2400, risk: "MEDIUM", x: 55, y: 80, lat: 9.9252, lng: 78.1198, arrival: "Medium", demand: "High" },
  { id: 3, name: "Salem Market", state: "TN", price: 2200, risk: "HIGH", x: 52, y: 70, lat: 11.6643, lng: 78.1460, arrival: "High", demand: "Low" },
  { id: 4, name: "Coimbatore Market", state: "TN", price: 2500, risk: "LOW", x: 48, y: 75, lat: 11.0168, lng: 76.9558, arrival: "Medium", demand: "High" },
  { id: 5, name: "Trichy Market", state: "TN", price: 2350, risk: "MEDIUM", x: 57, y: 76, lat: 10.7905, lng: 78.7047, arrival: "Low", demand: "High" },
  { id: 6, name: "Tirunelveli Market", state: "TN", price: 2100, risk: "HIGH", x: 52, y: 85, lat: 8.7139, lng: 77.7567, arrival: "High", demand: "Low" },
  { id: 7, name: "Vellore Market", state: "TN", price: 2650, risk: "LOW", x: 60, y: 65, lat: 12.9165, lng: 79.1325, arrival: "Medium", demand: "High" },
  { id: 8, name: "Erode Market", state: "TN", price: 2300, risk: "MEDIUM", x: 50, y: 72, lat: 11.3410, lng: 77.7172, arrival: "High", demand: "Medium" },
];

const SUPPLY_DEMAND_DATA = [
  {
    crop: "Tomato", emoji: "🍅", supply: 80, demand: 95,
    status: "Demand exceeds supply",
    statusColor: "oklch(0.54 0.23 25)",
    insight: "Tomato shortage risk expected in next 5 days. Recommend immediate supply redirection from surplus zones.",
    trend: "critical",
  },
  {
    crop: "Onion", emoji: "🧅", supply: 110, demand: 85,
    status: "Oversupply risk",
    statusColor: "oklch(0.64 0.17 68)",
    insight: "Onion arrival increased 45%. Price correction likely. Redirect excess to cold storage.",
    trend: "warning",
  },
  {
    crop: "Rice", emoji: "🌾", supply: 92, demand: 90,
    status: "Balanced",
    statusColor: "oklch(0.53 0.18 160)",
    insight: "Rice supply is well balanced. Continue monitoring for seasonal shifts.",
    trend: "stable",
  },
  {
    crop: "Wheat", emoji: "🌾", supply: 75, demand: 88,
    status: "Slight shortage",
    statusColor: "oklch(0.54 0.23 25)",
    insight: "Wheat supply 13% below demand. Consider MSP procurement intervention.",
    trend: "warning",
  },
];

const ALERTS = [
  {
    id: 1,
    type: "PRICE CRASH WARNING",
    severity: "critical",
    icon: TrendingDown,
    title: "Onion price may drop 15%",
    reason: "Arrival increased by 45% in last 3 days",
    recommendation: "Redirect supply to Chennai; activate cold storage at Nashik",
    affectedMarkets: 8,
    timeframe: "Next 3 days",
    crop: "Onion",
  },
  {
    id: 2,
    type: "WEATHER DISRUPTION",
    severity: "high",
    icon: CloudRain,
    title: "Heavy rainfall expected in coastal TN",
    reason: "IMD forecast: Red alert for Kancheepuram, Villupuram",
    recommendation: "Pre-position vehicles; arrange alternative routes via NH-44",
    affectedMarkets: 12,
    timeframe: "Next 48 hours",
    crop: "Multiple",
  },
  {
    id: 3,
    type: "SUPPLY SHORTAGE",
    severity: "high",
    icon: AlertCircle,
    title: "Tomato supply shortage predicted",
    reason: "Production dip of 22% in Krishnagiri district",
    recommendation: "Activate procurement from Karnataka; issue APMCs tender",
    affectedMarkets: 6,
    timeframe: "Next 5 days",
    crop: "Tomato",
  },
  {
    id: 4,
    type: "TRANSPORT ALERT",
    severity: "medium",
    icon: Truck,
    title: "Highway congestion — Madurai corridor",
    reason: "Ongoing road works on NH-785 causing 4-6 hour delays",
    recommendation: "Use alternate route via Dindigul; notify FPO logistics teams",
    affectedMarkets: 4,
    timeframe: "This week",
    crop: "All",
  },
];

const MARKET_TABLE_DATA = [
  { market: "Chennai", crop: "Tomato", price: 2600, trend: 8, arrival: "Low", demand: "High", risk: "Low", score: 94, rec: "Recommended" },
  { market: "Coimbatore", crop: "Onion", price: 1800, trend: -12, arrival: "High", demand: "Low", risk: "High", score: 42, rec: "Avoid" },
  { market: "Madurai", crop: "Rice", price: 2100, trend: 3, arrival: "Medium", demand: "Medium", risk: "Medium", score: 71, rec: "Watch" },
  { market: "Salem", crop: "Tomato", price: 2200, trend: -5, arrival: "High", demand: "Low", risk: "High", score: 38, rec: "Avoid" },
  { market: "Vellore", crop: "Wheat", price: 2650, trend: 6, arrival: "Low", demand: "High", risk: "Low", score: 88, rec: "Recommended" },
  { market: "Trichy", crop: "Maize", price: 1950, trend: 2, arrival: "Medium", demand: "Medium", risk: "Low", score: 76, rec: "Good" },
  { market: "Erode", crop: "Cotton", price: 6200, trend: 4, arrival: "Low", demand: "High", risk: "Low", score: 82, rec: "Good" },
  { market: "Tirunelveli", crop: "Banana", price: 1400, trend: -8, arrival: "High", demand: "Medium", risk: "Medium", score: 55, rec: "Watch" },
];

const MOVEMENT_DATA = [
  { from: "Krishnagiri Farmers", to: "Salem Collection", status: "On Time", delay: 5, qty: "280 Tons" },
  { from: "Madurai Farmers", to: "Chennai Market", status: "On Time", delay: 8, qty: "120 Tons" },
  { from: "Erode Collection", to: "Coimbatore", status: "Delayed", delay: 65, qty: "95 Tons" },
  { from: "Vellore Farmers", to: "Chennai Market", status: "On Time", delay: 12, qty: "200 Tons" },
  { from: "Trichy Collection", to: "Madurai Market", status: "At Risk", delay: 35, qty: "150 Tons" },
];

const RISK_ANALYTICS = [
  { name: "Price Risk", value: 35, color: "oklch(0.64 0.17 68)", level: "Medium" },
  { name: "Supply Risk", value: 70, color: "oklch(0.54 0.23 25)", level: "High" },
  { name: "Weather Risk", value: 20, color: "oklch(0.44 0.18 250)", level: "Low" },
  { name: "Transport Risk", value: 45, color: "oklch(0.54 0.23 25)", level: "Medium" },
];

const RADAR_DATA = [
  { subject: "Price", value: 65 },
  { subject: "Supply", value: 30 },
  { subject: "Demand", value: 78 },
  { subject: "Weather", value: 80 },
  { subject: "Transport", value: 55 },
  { subject: "Storage", value: 70 },
];

const POLICY_INSIGHTS = [
  {
    region: "Tamil Nadu",
    insight: "Tomato production increased 20% in Tamil Nadu. Demand remains stable at 95% absorption. Significant price pressure expected next week as harvest peaks simultaneously in 3 districts.",
    actions: ["Increase cold storage utilization to 85%", "Optimize inter-district market allocation", "Coordinate with Kerala APMCs for overflow absorption"],
    confidence: 92,
    priority: "HIGH",
  },
  {
    region: "Onion Belt",
    insight: "Onion arrivals surged 45% due to early harvest from Nashik and Kurnool. Export demand remains tepid. Domestic price correction of ₹300-500/quintal likely within 7 days.",
    actions: ["Activate NAFED buffer procurement", "Fast-track export incentive clearances", "Alert FPOs to delay non-essential arrivals by 10 days"],
    confidence: 87,
    priority: "HIGH",
  },
  {
    region: "Wheat Corridor",
    insight: "Wheat procurement at MSP running 12% below target for current season. Supply shortfall emerging in urban centers. Rabi season outlook positive but gap needs bridge supply.",
    actions: ["Issue emergency procurement tender via FCI", "Engage Punjab/Haryana FPOs for spot procurement", "Review MSP revision for next quarter"],
    confidence: 78,
    priority: "MEDIUM",
  },
];

// ── Sparkline Component ───────────────────────────────────────────────────

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const h = 28, w = 80;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline
        points={points}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        opacity={0.8}
      />
    </svg>
  );
}

// ── Circular Progress ─────────────────────────────────────────────────────

function CircularProgress({ value, color, size = 80, label }: { value: number; color: string; size?: number; label: string }) {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth="6" className="text-muted/60" fill="none" />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r}
            stroke={color} strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ - dash }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[13px] font-bold tabnum" style={{ color }}>{value}%</span>
        </div>
      </div>
      <span className="text-center text-[11px] font-semibold text-muted-foreground">{label}</span>
    </div>
  );
}

// ── Risk Badge ────────────────────────────────────────────────────────────

function RiskPill({ level }: { level: string }) {
  const cfg: Record<string, { bg: string; text: string; border: string }> = {
    LOW:    { bg: "oklch(0.53 0.18 160)/12", text: "oklch(0.40 0.15 160)", border: "oklch(0.53 0.18 160)/25" },
    MEDIUM: { bg: "oklch(0.64 0.17 68)/12",  text: "oklch(0.50 0.14 68)",  border: "oklch(0.64 0.17 68)/25" },
    HIGH:   { bg: "oklch(0.54 0.23 25)/12",  text: "oklch(0.45 0.20 25)",  border: "oklch(0.54 0.23 25)/25" },
    Low:    { bg: "oklch(0.53 0.18 160)/12", text: "oklch(0.40 0.15 160)", border: "oklch(0.53 0.18 160)/25" },
    Medium: { bg: "oklch(0.64 0.17 68)/12",  text: "oklch(0.50 0.14 68)",  border: "oklch(0.64 0.17 68)/25" },
    High:   { bg: "oklch(0.54 0.23 25)/12",  text: "oklch(0.45 0.20 25)",  border: "oklch(0.54 0.23 25)/25" },
  };
  const c = cfg[level] ?? cfg.MEDIUM;
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide border"
      style={{ background: `color-mix(in oklch, ${c.bg})`, color: c.text, borderColor: `color-mix(in oklch, ${c.border})` }}
    >
      {level}
    </span>
  );
}

function LiveHeatMap({ locations, hoveredMarket, setHoveredMarket }: { locations: typeof MARKET_LOCATIONS; hoveredMarket: number | null; setHoveredMarket: (id: number | null) => void }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: number]: L.CircleMarker }>({});

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      // Initialize map, centering on Tamil Nadu
      const map = L.map(mapRef.current).setView([11.1271, 78.6569], 7);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      mapInstance.current = map;
    }

    const map = mapInstance.current;

    // Clear old markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    locations.forEach(m => {
      if (!m.lat || !m.lng) return;
      const riskColor = m.risk === "LOW" ? "#8e2eff" : m.risk === "MEDIUM" ? "#ff4281" : "#ff3b1a";
      
      const marker = L.circleMarker([m.lat, m.lng], {
        radius: m.id === hoveredMarket ? 12 : 8,
        fillColor: riskColor,
        color: "#ffffff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
      }).addTo(map);

      const popupContent = `
        <div style="font-family: 'Inter', sans-serif; font-size: 12px; min-width: 120px;">
          <div style="font-weight: 700; color: #111; margin-bottom: 4px;">${m.name}</div>
          <div style="color: #555; margin-bottom: 4px;">Price: ₹${m.price.toLocaleString("en-IN")}/q</div>
          <div style="color: ${riskColor}; font-weight: 700;">${m.risk} RISK</div>
          <div style="color: #666; margin-top: 4px; font-size: 11px;">Arrival: ${m.arrival}</div>
          <div style="color: #666; font-size: 11px;">Demand: ${m.demand}</div>
        </div>
      `;
      marker.bindPopup(popupContent);
      
      marker.on('mouseover', function () {
        this.openPopup();
        setHoveredMarket(m.id);
      });
      marker.on('mouseout', function () {
        this.closePopup();
        setHoveredMarket(null);
      });

      if (m.id === hoveredMarket) {
        marker.openPopup();
      }

      markersRef.current[m.id] = marker;
    });

  }, [locations, hoveredMarket, setHoveredMarket]);

  useEffect(() => {
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return <div ref={mapRef} style={{ width: '100%', height: '100%', zIndex: 1 }} />;
}

// ── Main Component ────────────────────────────────────────────────────────

function GovernmentCommandCenter() {
  useEffect(() => {
    enterGovPortal();
  }, []);

  const shell = usePageShell({
    title: "Command Center",
    subtitle: "Regional agricultural market monitoring and policy intelligence",
  });
  const [selectedRegion, setSelectedRegion] = useState("Tamil Nadu");
  const [selectedCrop, setSelectedCrop] = useState("All Crops");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortCol, setSortCol] = useState<string>("score");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [expandedAlert, setExpandedAlert] = useState<number | null>(1);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportType, setReportType] = useState<string | null>(null);
  const [supplyForm, setSupplyForm] = useState({ crop: "Tomato", quantity: "50", markets: [] as string[] });
  const [supplyPlan, setSupplyPlan] = useState<null | { distributions: { market: string; qty: string; reason: string }[] }>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hoveredMarket, setHoveredMarket] = useState<number | null>(null);

  const filteredTable = MARKET_TABLE_DATA
    .filter(r =>
      (!searchQuery || r.market.toLowerCase().includes(searchQuery.toLowerCase()) || r.crop.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (selectedCrop === "All Crops" || r.crop === selectedCrop)
    )
    .sort((a, b) => {
      const av = (a as any)[sortCol];
      const bv = (b as any)[sortCol];
      if (typeof av === "number") return sortDir === "asc" ? av - bv : bv - av;
      return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });

  function handleSort(col: string) {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("desc"); }
  }

  function generateSupplyPlan() {
    setIsGenerating(true);
    setTimeout(() => {
      const qty = parseInt(supplyForm.quantity) || 50;
      setSupplyPlan({
        distributions: [
          { market: "Chennai", qty: `${Math.round(qty * 0.5)} Tons`, reason: "Highest demand index (94/100), premium prices, low supply" },
          { market: "Madurai", qty: `${Math.round(qty * 0.3)} Tons`, reason: "Medium demand, fair pricing, lower transport risk" },
          { market: "Coimbatore", qty: `${Math.round(qty * 0.2)} Tons`, reason: "Stable market, buffer requirement for western TN" },
        ],
      });
      setIsGenerating(false);
    }, 1800);
  }

  function downloadPDF(type: string, region: string) {
    const typeLabel =
      type === "weekly" ? "Weekly Regional Market Report" :
      type === "crop"   ? "Crop Portfolio Analysis" :
      type === "risk"   ? "Regional Risk Assessment" :
                          "Intelligence Report";

    const dateStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const fileName = `SmartAg-${type}-report-${new Date().toISOString().slice(0,10)}.pdf`;

    const sectionMap: Record<string, { title: string; content: string }[]> = {
      weekly: [
        { title: "Executive Summary", content: `Weekly market performance for ${region} indicates a net positive trend with 87% supply stability. 245 markets monitored across 8 major districts.` },
        { title: "Price Movement Analysis", content: "Tomato prices surged 8% in Chennai due to supply constraints. Onion prices saw downward pressure with 15% decline forecast. Rice and wheat remained stable within ±3% range." },
        { title: "Supply Chain Status", content: "Total daily arrivals reached 42,500 tons, up 8% from previous week. 4 major corridor delays reported; alternate routing activated for Madurai-Chennai route." },
        { title: "Risk Assessment", content: "Overall market risk classified as MEDIUM. 5 high-risk zones identified. Price crash warning issued for onion belt. Weather disruption alert active for coastal districts." },
        { title: "Market Intelligence Table", content: "", isTable: true },
        { title: "Recommendations", content: "1. Redirect tomato supply from Salem to Chennai.\n2. Activate NAFED buffer for onion price stabilization.\n3. Review cold storage capacity utilization across Krishnagiri region." },
      ],
      crop: [
        { title: "Crop Portfolio Overview", content: "68 active crop varieties monitored this season. Tomato, Onion, and Rice account for 65% of total market value. Cotton exports performing above seasonal average." },
        { title: "Tomato Analysis", content: "Production: 80% of target. Demand Index: 95/100. Price: ₹2,600/q (Chennai). Shortage risk in 5–7 days. Recommend MSP floor activation." },
        { title: "Onion Analysis", content: "Arrival Surge: +45% above average. Price Forecast: -15% in 3 days. Recommend cold storage activation and export facilitation." },
        { title: "Rice Analysis", content: "Supply balanced at 92% of demand. Stable seasonal trend. No intervention required." },
        { title: "Wheat Analysis", content: "Supply deficit of 13% vs demand. MSP procurement recommended. Rabi outlook positive — gap is bridgeable." },
        { title: "Seasonal Forecast", content: "Kharif season: Normal to above-normal rainfall expected. Paddy cultivation area projected to increase by 8%. Groundnut production may see 12% decline due to late monsoon entry." },
      ],
      risk: [
        { title: "Regional Risk Summary", content: `Risk assessment for ${region} as of ${dateStr}. Overall risk score: 42/100 (Medium). Trend: Stable with localized concerns.` },
        { title: "Price Risk (35% — Medium)", content: "Onion and tomato face the highest price volatility. 3 commodities at red-alert level. MSP compliance rate: 78% across monitored APMCs." },
        { title: "Supply Risk (70% — High)", content: "Tomato supply deficit emerging in North TN districts. Wheat procurement below target. Rice supply stable with good buffer stock." },
        { title: "Weather Risk (20% — Low)", content: "IMD outlook: Low probability of extreme events for next 7 days. Coastal Tamil Nadu on moderate alert. Irrigation status normal for 80% of agricultural zones." },
        { title: "Transport Risk (45% — Medium)", content: "NH-785 congestion causing supply chain disruptions. Railway freight capacity at 85%. 2 major collection centers facing connectivity issues." },
        { title: "Early Warning Alerts", content: "CRITICAL: Onion price crash warning — 8 markets affected.\nHIGH: Heavy rainfall alert — coastal TN — 12 markets.\nHIGH: Tomato shortage — Krishnagiri — 6 markets.\nMEDIUM: Transport congestion — Madurai corridor — 4 markets." },
        { title: "Mitigation Plan", content: "1. Pre-position emergency supply buffers in 5 high-risk districts.\n2. Activate alternate transport corridors.\n3. Enhance digital monitoring of at-risk markets.\n4. Coordinate with state PWD for road restoration timeline." },
      ],
    };

    const sections = sectionMap[type] ?? sectionMap.weekly;

    const tableRows = MARKET_TABLE_DATA.map(r => `
      <tr>
        <td>${r.market}</td>
        <td>${r.crop}</td>
        <td>₹${r.price.toLocaleString("en-IN")}</td>
        <td style="color:${r.trend >= 0 ? "#16a34a" : "#dc2626"}">${r.trend >= 0 ? "↑" : "↓"}${Math.abs(r.trend)}%</td>
        <td>${r.arrival}</td>
        <td>${r.demand}</td>
        <td style="color:${r.risk === "Low" ? "#16a34a" : r.risk === "High" ? "#dc2626" : "#d97706"}">${r.risk}</td>
        <td><strong>${r.score}/100</strong></td>
        <td>${r.rec}</td>
      </tr>`).join("");

    const sectionsHtml = sections.map((s, i) => {
      if ((s as any).isTable) {
        return `<div class="section">
          <div class="section-title">${s.title}</div>
          <table>
            <thead><tr>
              <th>Market</th><th>Crop</th><th>Price</th><th>Trend</th>
              <th>Arrival</th><th>Demand</th><th>Risk</th><th>AI Score</th><th>Recommendation</th>
            </tr></thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>`;
      }
      return `<div class="section">
        <div class="section-title">${s.title}</div>
        <p>${s.content.replace(/\n/g, "<br/>")}</p>
      </div>`;
    }).join("");

    const alertsHtml = [
      { sev: "CRITICAL", color: "#dc2626", bg: "#fef2f2", title: "Onion price may drop 15%", detail: "Arrival +45% — Redirect supply to Chennai; activate cold storage." },
      { sev: "HIGH",     color: "#d97706", bg: "#fffbeb", title: "Heavy rainfall — coastal TN", detail: "IMD Red alert — Pre-position vehicles; alternate routes via NH-44." },
      { sev: "HIGH",     color: "#d97706", bg: "#fffbeb", title: "Tomato supply shortage", detail: "Production dip 22% in Krishnagiri — Activate Karnataka procurement." },
    ].map(a => `<div style="border-left:4px solid ${a.color};background:${a.bg};padding:8px 12px;border-radius:4px;margin-bottom:8px">
      <span style="font-size:9px;font-weight:700;color:${a.color};text-transform:uppercase">${a.sev}</span>
      <div style="font-weight:600;font-size:12px;margin:2px 0">${a.title}</div>
      <div style="font-size:11px;color:#555">${a.detail}</div>
    </div>`).join("");

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${typeLabel} — ${region}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    @page { size: A4; margin: 20mm 18mm 20mm 18mm; }
    body { font-family: 'Segoe UI', Arial, sans-serif; font-size: 12px; color: #111; background: #fff; }

    /* ── Header ── */
    .header { border-bottom: 3px solid #1e40af; padding-bottom: 14px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: flex-end; }
    .header-left .org { font-size: 9px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #1e40af; }
    .header-left .title { font-size: 20px; font-weight: 800; color: #0f172a; margin: 4px 0 2px; }
    .header-left .sub { font-size: 11px; color: #64748b; }
    .header-right { text-align: right; }
    .header-right .conf-label { font-size: 9px; color: #64748b; text-transform: uppercase; }
    .header-right .conf-val { font-size: 22px; font-weight: 800; color: #16a34a; }
    .header-right .conf-sub { font-size: 9px; color: #64748b; }

    /* ── KPI strip ── */
    .kpi-strip { display: flex; gap: 12px; margin-bottom: 20px; }
    .kpi { flex: 1; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 12px; text-align: center; background: #f8fafc; }
    .kpi-val { font-size: 18px; font-weight: 800; color: #1e40af; }
    .kpi-lbl { font-size: 9px; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 2px; }

    /* ── Sections ── */
    .section { margin-bottom: 16px; page-break-inside: avoid; }
    .section-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #1e40af; border-left: 3px solid #1e40af; padding-left: 8px; margin-bottom: 6px; }
    .section p { font-size: 12px; line-height: 1.7; color: #334155; }

    /* ── Table ── */
    table { width: 100%; border-collapse: collapse; font-size: 10px; margin-top: 6px; }
    thead tr { background: #1e40af; color: #fff; }
    th { padding: 6px 8px; text-align: left; font-weight: 600; letter-spacing: 0.04em; }
    tbody tr:nth-child(even) { background: #f8fafc; }
    tbody tr:hover { background: #eff6ff; }
    td { padding: 5px 8px; border-bottom: 1px solid #e2e8f0; color: #334155; }

    /* ── Alerts box ── */
    .alerts-section { margin-bottom: 18px; }
    .alerts-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #dc2626; border-left: 3px solid #dc2626; padding-left: 8px; margin-bottom: 8px; }

    /* ── Footer ── */
    .footer { border-top: 1px solid #e2e8f0; padding-top: 10px; margin-top: 24px; display: flex; justify-content: space-between; font-size: 9px; color: #94a3b8; }

    /* ── Print only ── */
    @media screen { body { max-width: 800px; margin: 24px auto; padding: 24px; box-shadow: 0 4px 32px rgba(0,0,0,0.12); } }
    @media print { body { margin: 0; padding: 0; box-shadow: none; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="header-left">
      <div class="org">SmartAg Ops · Government &amp; FPO Intelligence</div>
      <div class="title">${typeLabel}</div>
      <div class="sub">${region} &nbsp;·&nbsp; Generated ${dateStr}</div>
    </div>
    <div class="header-right">
      <div class="conf-label">AI Confidence</div>
      <div class="conf-val">89%</div>
      <div class="conf-sub">High reliability</div>
    </div>
  </div>

  <div class="kpi-strip">
    <div class="kpi"><div class="kpi-val">245</div><div class="kpi-lbl">Markets Monitored</div></div>
    <div class="kpi"><div class="kpi-val">68</div><div class="kpi-lbl">Active Crops</div></div>
    <div class="kpi"><div class="kpi-val">42,500</div><div class="kpi-lbl">Daily Arrival (Tons)</div></div>
    <div class="kpi"><div class="kpi-val">87%</div><div class="kpi-lbl">Supply Stability</div></div>
    <div class="kpi"><div class="kpi-val">+18%</div><div class="kpi-lbl">Revenue Impact</div></div>
  </div>

  <div class="alerts-section">
    <div class="alerts-title">⚠ Active Risk Alerts</div>
    ${alertsHtml}
  </div>

  ${sectionsHtml}

  <div class="footer">
    <span>SmartAg Ops Advisor — Confidential Government Intelligence Report</span>
    <span>${fileName}</span>
  </div>

  <script>window.onload = function() { window.focus(); window.print(); };<\/script>
</body>
</html>`;

    const win = window.open("", "_blank", "width=900,height=700");
    if (win) {
      win.document.write(htmlContent);
      win.document.close();
    }
  }

  return (
    <AppShell
      title={shell.title}
      subtitle={shell.subtitle}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            id="gov-date-selector"
          />
          <select
            value={selectedRegion}
            onChange={e => setSelectedRegion(e.target.value)}
            className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            id="gov-region-selector"
          >
            {REGIONS.map(r => <option key={r}>{r}</option>)}
          </select>
          <select
            value={selectedCrop}
            onChange={e => setSelectedCrop(e.target.value)}
            className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
            id="gov-crop-selector"
          >
            {CROPS_LIST.map(c => <option key={c}>{c}</option>)}
          </select>
          <button
            id="gov-export-report"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg gradient-ai px-3 text-xs font-semibold text-white shadow-sm transition-colors"
            onClick={() => { setReportType("weekly"); setShowReportModal(true); }}
          >
            <Download className="h-3.5 w-3.5" />
            Export Report
          </button>
        </div>
      }
    >
      <GovContextStrip badge={shell.govBadge} />
      <div className="space-y-6 pb-8">

        {/* ── SECTION 1: Regional KPI Cards ─────────────────────────── */}
        <Section id="section-kpi" label="REGIONAL OVERVIEW" icon={BarChart3}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {KPI_DATA.map((kpi, i) => (
              <motion.div
                key={kpi.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="relative overflow-hidden rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-elevated transition-shadow"
                id={`kpi-card-${kpi.id}`}
              >
                <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: `linear-gradient(90deg, ${kpi.color}, transparent)` }} />
                <div className="flex items-start justify-between">
                  <div
                    className="grid h-8 w-8 place-items-center rounded-lg"
                    style={{ background: `oklch(from ${kpi.color} l c h / 0.12)` }}
                  >
                    <kpi.icon className="h-4 w-4" style={{ color: kpi.color }} />
                  </div>
                  {kpi.trendUp !== null && (
                    <span className={cn(
                      "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                      kpi.trendUp ? "bg-[oklch(0.53_0.18_160)]/10 text-[oklch(0.40_0.15_160)]" : "bg-[oklch(0.54_0.23_25)]/10 text-[oklch(0.45_0.20_25)]"
                    )}>
                      {kpi.trendUp ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                      {kpi.trend}
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <div className="font-display text-xl font-bold tabnum" style={{ color: kpi.color }}>
                    {kpi.value}<span className="ml-0.5 text-sm text-muted-foreground">{kpi.unit}</span>
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-foreground">{kpi.label}</div>
                  <div className="mt-0.5 text-[10px] text-muted-foreground">{kpi.context}</div>
                </div>
                <div className="mt-2">
                  <Sparkline data={kpi.spark} color={kpi.color} />
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── SECTION 2: Live Heat Map ───────────────────────────────── */}
        <Section id="section-map" label="LIVE AGRICULTURAL HEAT MAP" icon={MapPin}>
          <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-card" style={{ minHeight: 380 }}>
            <div className="absolute inset-0" style={{
              background: "radial-gradient(ellipse at 60% 70%, oklch(0.53 0.18 160)/0.06, transparent 60%), radial-gradient(ellipse at 20% 30%, oklch(0.44 0.18 250)/0.05, transparent 55%)"
            }} />

            {/* Legend */}
            <div className="absolute right-4 top-4 z-10 flex flex-col gap-1.5 rounded-lg border border-border bg-card/90 p-3 backdrop-blur-sm shadow-card">
              <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Risk Status</div>
              {[["LOW", "oklch(0.53 0.18 160)"], ["MEDIUM", "oklch(0.64 0.17 68)"], ["HIGH", "oklch(0.54 0.23 25)"]].map(([label, color]) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ background: color }} />
                  <span className="text-[11px] font-semibold text-foreground">{label}</span>
                </div>
              ))}
            </div>

            <div className="relative mx-auto" style={{ width: "100%", height: 360, zIndex: 0 }}>
              <LiveHeatMap locations={MARKET_LOCATIONS} hoveredMarket={hoveredMarket} setHoveredMarket={setHoveredMarket} />
            </div>

            {/* Market cards at bottom */}
            <div className="border-t border-border px-4 pb-4 pt-3">
              <div className="flex flex-wrap gap-2">
                {MARKET_LOCATIONS.map(m => {
                  const riskColor = m.risk === "LOW" ? "oklch(0.53 0.18 160)" : m.risk === "MEDIUM" ? "oklch(0.64 0.17 68)" : "oklch(0.54 0.23 25)";
                  return (
                    <button
                      key={m.id}
                      id={`map-market-${m.id}`}
                      onMouseEnter={() => setHoveredMarket(m.id)}
                      onMouseLeave={() => setHoveredMarket(null)}
                      className="group flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 py-1.5 text-left transition-all hover:border-[oklch(0.44_0.18_250)]/40 hover:bg-[oklch(0.44_0.18_250)]/5"
                    >
                      <div className="h-2 w-2 rounded-full shrink-0" style={{ background: riskColor }} />
                      <div>
                        <div className="text-[11px] font-semibold text-foreground">{m.name}</div>
                        <div className="text-[10px] text-muted-foreground">₹{m.price.toLocaleString("en-IN")}/q</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Section>

        {/* ── SECTION 3: Supply-Demand Intelligence ─────────────────── */}
        <Section id="section-supply-demand" label="SUPPLY-DEMAND INTELLIGENCE" icon={Activity}>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {SUPPLY_DEMAND_DATA.map((item, i) => {
              const balance = item.supply - item.demand;
              const status = item.trend === "critical" ? "oklch(0.54 0.23 25)" : item.trend === "warning" ? "oklch(0.64 0.17 68)" : "oklch(0.53 0.18 160)";
              return (
                <motion.div
                  key={item.crop}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="rounded-xl border border-border bg-card p-5 shadow-card"
                  id={`supply-demand-${item.crop.toLowerCase()}`}
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <div className="font-display text-sm font-bold text-foreground">{item.crop}</div>
                      <div className="text-[10px] font-semibold" style={{ color: status }}>{item.status}</div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <SupplyBar label="Supply" value={item.supply} color="oklch(0.44 0.18 250)" />
                    <SupplyBar label="Demand" value={item.demand} color={status} />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">Balance</span>
                    <span className={cn("font-bold tabnum", balance >= 0 ? "text-[oklch(0.40_0.15_160)]" : "text-[oklch(0.45_0.20_25)]")}>
                      {balance >= 0 ? "+" : ""}{balance}%
                    </span>
                  </div>

                  <div className="mt-3 rounded-lg border border-border bg-muted/40 p-2.5">
                    <div className="flex items-start gap-1.5">
                      <Zap className="h-3 w-3 mt-0.5 shrink-0 text-[oklch(0.44_0.18_250)]" />
                      <p className="text-[10px] leading-relaxed text-muted-foreground">{item.insight}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Section>

        {/* ── SECTION 4: Early Warning System ───────────────────────── */}
        <Section id="section-alerts" label="EARLY WARNING SYSTEM — AI RISK ALERTS" icon={AlertTriangle}>
          <div className="space-y-2.5">
            {ALERTS.map((alert, i) => {
              const isExpanded = expandedAlert === alert.id;
              const severityColors: Record<string, { border: string; bg: string; badge: string; text: string }> = {
                critical: { border: "oklch(0.54 0.23 25)", bg: "oklch(0.54 0.23 25)/5", badge: "oklch(0.54 0.23 25)", text: "oklch(0.45 0.20 25)" },
                high:     { border: "oklch(0.64 0.17 68)", bg: "oklch(0.64 0.17 68)/5", badge: "oklch(0.64 0.17 68)", text: "oklch(0.50 0.14 68)" },
                medium:   { border: "oklch(0.44 0.18 250)", bg: "oklch(0.44 0.18 250)/5", badge: "oklch(0.44 0.18 250)", text: "oklch(0.38 0.17 250)" },
              };
              const sc = severityColors[alert.severity] ?? severityColors.medium;
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className="overflow-hidden rounded-xl border-l-4 border border-border bg-card shadow-card cursor-pointer hover:shadow-elevated transition-shadow"
                  style={{ borderLeftColor: sc.border }}
                  id={`alert-${alert.id}`}
                  onClick={() => setExpandedAlert(isExpanded ? null : alert.id)}
                >
                  <div className="flex items-start gap-3 p-4">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: `oklch(from ${sc.badge} l c h / 0.12)` }}>
                      <alert.icon className="h-4.5 w-4.5" style={{ color: sc.badge }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: sc.text }}>{alert.type}</span>
                        <span className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase" style={{ background: `oklch(from ${sc.badge} l c h / 0.12)`, color: sc.text }}>
                          {alert.severity}
                        </span>
                        <span className="text-[10px] text-muted-foreground">· {alert.timeframe}</span>
                        <span className="ml-auto text-[10px] text-muted-foreground">{alert.affectedMarkets} markets affected</span>
                      </div>
                      <div className="mt-1 text-[13px] font-semibold text-foreground">{alert.title}</div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground">{alert.reason}</div>
                    </div>
                    <button className="shrink-0 ml-2 text-muted-foreground hover:text-foreground transition-colors">
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-border px-4 pb-4 pt-3"
                        style={{ background: `oklch(from ${sc.badge} l c h / 0.04)` }}
                      >
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[oklch(0.40_0.15_160)]" />
                          <div>
                            <div className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-1">AI Recommendation</div>
                            <p className="text-[12px] font-medium text-foreground">{alert.recommendation}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </Section>

        {/* ── SECTION 5: Market Performance Table ───────────────────── */}
        <Section id="section-market-table" label="MARKET PERFORMANCE COMPARISON" icon={BarChart3}>
          <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
            {/* Table Controls */}
            <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
              <div className="relative flex-1 min-w-48">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="market-table-search"
                  placeholder="Search markets or crops..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="h-8 w-full rounded-lg border border-border bg-muted/40 pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[oklch(0.44_0.18_250)]/50"
                />
              </div>
              <select
                value={selectedCrop}
                onChange={e => setSelectedCrop(e.target.value)}
                id="market-table-crop-filter"
                className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:outline-none"
              >
                {CROPS_LIST.map(c => <option key={c}>{c}</option>)}
              </select>
              <div className="text-[11px] text-muted-foreground">{filteredTable.length} results</div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-[12px]">
                <thead>
                  <tr className="border-b border-border bg-muted/30 text-left text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                    {[
                      ["market", "Market"], ["crop", "Crop"], ["price", "Price"], ["trend", "Trend"],
                      ["arrival", "Arrival"], ["demand", "Demand"], ["risk", "Risk"], ["score", "AI Score"], ["rec", "Recommendation"]
                    ].map(([key, label]) => (
                      <th
                        key={key} id={`table-sort-${key}`}
                        className="px-4 py-2.5 cursor-pointer select-none hover:text-foreground transition-colors"
                        onClick={() => handleSort(key)}
                      >
                        <div className="flex items-center gap-1">
                          {label}
                          {sortCol === key && (sortDir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />)}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredTable.map((row, i) => (
                    <tr key={`${row.market}-${row.crop}`} className="border-b border-border/50 hover:bg-muted/25 transition-colors">
                      <td className="px-4 py-3 font-semibold text-foreground">{row.market}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.crop}</td>
                      <td className="px-4 py-3 font-mono font-semibold tabnum">₹{row.price.toLocaleString("en-IN")}</td>
                      <td className={cn("px-4 py-3 font-mono font-semibold tabnum", row.trend >= 0 ? "text-[oklch(0.40_0.15_160)]" : "text-[oklch(0.45_0.20_25)]")}>
                        {row.trend >= 0 ? "↑" : "↓"}{Math.abs(row.trend)}%
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{row.arrival}</td>
                      <td className="px-4 py-3 text-muted-foreground">{row.demand}</td>
                      <td className="px-4 py-3"><RiskPill level={row.risk} /></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${row.score}%`,
                                background: row.score >= 80 ? "oklch(0.53 0.18 160)" : row.score >= 60 ? "oklch(0.64 0.17 68)" : "oklch(0.54 0.23 25)"
                              }}
                            />
                          </div>
                          <span className="font-mono font-bold tabnum text-foreground">{row.score}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <RecBadge rec={row.rec} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── SECTION 6: FPO Supply Planning ────────────────────────── */}
        <Section id="section-supply-plan" label="FPO SUPPLY PLANNING" icon={Target}>
          <div className="grid gap-4 xl:grid-cols-2">
            {/* Input form */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <h3 className="font-display text-sm font-bold text-foreground mb-4">AI Distribution Planner</h3>
              <div className="space-y-3">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Crop</label>
                  <select
                    id="supply-plan-crop"
                    value={supplyForm.crop}
                    onChange={e => setSupplyForm(f => ({ ...f, crop: e.target.value }))}
                    className="h-9 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[oklch(0.44_0.18_250)]/50"
                  >
                    {["Tomato", "Onion", "Rice", "Wheat", "Cotton", "Maize"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Available Quantity (Tons)</label>
                  <input
                    id="supply-plan-qty"
                    type="number"
                    value={supplyForm.quantity}
                    onChange={e => setSupplyForm(f => ({ ...f, quantity: e.target.value }))}
                    className="h-9 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[oklch(0.44_0.18_250)]/50"
                    placeholder="e.g. 50"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Available Markets</label>
                  <div className="flex flex-wrap gap-2">
                    {["Chennai", "Madurai", "Coimbatore", "Salem", "Trichy", "Vellore"].map(m => (
                      <button
                        key={m}
                        id={`supply-plan-market-${m.toLowerCase()}`}
                        onClick={() => setSupplyForm(f => ({
                          ...f,
                          markets: f.markets.includes(m) ? f.markets.filter(x => x !== m) : [...f.markets, m]
                        }))}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition-all",
                          supplyForm.markets.includes(m)
                            ? "border-[oklch(0.44_0.18_250)] bg-[oklch(0.44_0.18_250)]/10 text-[oklch(0.44_0.18_250)]"
                            : "border-border bg-muted/30 text-muted-foreground hover:border-[oklch(0.44_0.18_250)]/40"
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  id="supply-plan-generate"
                  onClick={generateSupplyPlan}
                  disabled={isGenerating}
                  className="mt-2 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[oklch(0.44_0.18_250)] text-sm font-semibold text-white shadow-sm hover:bg-[oklch(0.40_0.18_250)] disabled:opacity-60 transition-colors"
                >
                  {isGenerating ? (
                    <><RefreshCw className="h-3.5 w-3.5 animate-spin" /> Generating AI Plan...</>
                  ) : (
                    <><Zap className="h-3.5 w-3.5" /> Generate Distribution Plan</>
                  )}
                </button>
              </div>
            </div>

            {/* Output */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <h3 className="font-display text-sm font-bold text-foreground mb-4">Recommended Distribution Plan</h3>
              <AnimatePresence mode="wait">
                {!supplyPlan && !isGenerating && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-40 flex-col items-center justify-center text-center"
                  >
                    <Target className="h-8 w-8 text-muted-foreground/40 mb-2" />
                    <p className="text-sm text-muted-foreground">Configure crop, quantity, and markets to generate an AI-optimized distribution plan.</p>
                  </motion.div>
                )}
                {isGenerating && (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-40 flex-col items-center justify-center gap-3"
                  >
                    <div className="h-7 w-7 animate-spin rounded-full border-4 border-[oklch(0.44_0.18_250)] border-t-transparent" />
                    <p className="text-[12px] text-muted-foreground animate-pulse">AI analyzing market conditions...</p>
                  </motion.div>
                )}
                {supplyPlan && !isGenerating && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-3 flex items-center gap-2 rounded-lg border border-[oklch(0.53_0.18_160)]/25 bg-[oklch(0.53_0.18_160)]/8 px-3 py-2">
                      <CheckCircle2 className="h-4 w-4 text-[oklch(0.40_0.15_160)]" />
                      <div className="text-[12px]">
                        <span className="font-semibold text-foreground">Available: {supplyForm.quantity} Tons {supplyForm.crop}</span>
                        <span className="ml-2 text-muted-foreground">→ AI-optimized for maximum revenue</span>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      {supplyPlan.distributions.map((d, i) => (
                        <div key={d.market} className="rounded-lg border border-border bg-muted/30 p-3">
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                              <div className="grid h-6 w-6 place-items-center rounded-md bg-[oklch(0.44_0.18_250)]/12 text-[10px] font-bold text-[oklch(0.44_0.18_250)]">{i + 1}</div>
                              <span className="text-[13px] font-semibold text-foreground">{d.market}</span>
                            </div>
                            <span className="font-mono text-[13px] font-bold tabnum text-[oklch(0.44_0.18_250)]">{d.qty}</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground pl-8">{d.reason}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Section>

        {/* ── SECTION 7: Crop Movement Monitor ──────────────────────── */}
        <Section id="section-movement" label="CROP MOVEMENT MONITOR" icon={Truck}>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {/* Flow Visualization */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="mb-5 flex items-center justify-around gap-2">
                {[
                  { label: "Farmers", icon: Users, color: "oklch(0.53 0.18 160)" },
                  { label: "Collection Centers", icon: Package, color: "oklch(0.44 0.18 250)" },
                  { label: "Markets", icon: Store, color: "oklch(0.64 0.17 68)" },
                  { label: "Consumers", icon: Users, color: "oklch(0.54 0.23 25)/70" },
                ].map((node, i, arr) => (
                  <div key={node.label} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="grid h-10 w-10 place-items-center rounded-xl border border-border shadow-card" style={{ background: `oklch(from ${node.color} l c h / 0.10)` }}>
                        <node.icon className="h-5 w-5" style={{ color: node.color }} />
                      </div>
                      <span className="text-center text-[10px] font-semibold text-foreground max-w-16 leading-tight">{node.label}</span>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="flex items-center gap-0.5 pb-5">
                        <div className="h-px w-6 bg-border" />
                        <ArrowRight className="h-3 w-3 text-muted-foreground/60" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                {MOVEMENT_DATA.map((m, i) => {
                  const isOnTime = m.status === "On Time";
                  const isDelayed = m.status === "Delayed";
                  const statusColor = isOnTime ? "oklch(0.53 0.18 160)" : isDelayed ? "oklch(0.54 0.23 25)" : "oklch(0.64 0.17 68)";
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/30 px-4 py-2.5"
                      id={`movement-${i}`}
                    >
                      <Truck className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12px] font-semibold text-foreground">{m.from} → {m.to}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-mono text-muted-foreground">{m.qty}</span>
                        <span className="text-[10px] font-bold" style={{ color: statusColor }}>{m.status}</span>
                        <div className="flex items-center gap-1">
                          <div className="h-1.5 w-12 overflow-hidden rounded-full bg-muted">
                            <div className="h-full rounded-full" style={{ width: `${Math.min(m.delay, 100)}%`, background: statusColor }} />
                          </div>
                          <span className="text-[10px] font-mono text-muted-foreground">{m.delay}%</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </Section>

        {/* ── SECTION 8: Regional Risk Analytics ────────────────────── */}
        <Section id="section-risk" label="REGIONAL RISK ANALYTICS" icon={ShieldAlert}>
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-display text-sm font-bold text-foreground mb-6">Risk Indicators</h3>
              <div className="flex flex-wrap justify-around gap-6">
                {RISK_ANALYTICS.map(r => (
                  <CircularProgress key={r.name} value={r.value} color={r.color} size={88} label={r.name} />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 shadow-card">
              <h3 className="font-display text-sm font-bold text-foreground mb-4">Risk Radar — {selectedRegion}</h3>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={RADAR_DATA} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke="oklch(0.88 0.008 250)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontFamily: "Inter", fill: "oklch(0.48 0.016 250)" }} />
                  <Radar
                    name="Risk Profile"
                    dataKey="value"
                    stroke="oklch(0.44 0.18 250)"
                    fill="oklch(0.44 0.18 250)"
                    fillOpacity={0.15}
                    strokeWidth={1.5}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: 8, border: "1px solid oklch(0.88 0.008 250)", fontSize: 11 }}
                    formatter={(v: number) => [`${v}%`, "Score"]}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Section>

        {/* ── SECTION 9: AI Policy Insights ─────────────────────────── */}
        <Section id="section-policy" label="AI POLICY INSIGHTS" icon={Zap}>
          <div className="grid gap-4 xl:grid-cols-3">
            {POLICY_INSIGHTS.map((insight, i) => (
              <motion.div
                key={insight.region}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-card"
                id={`policy-insight-${i}`}
              >
                <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: `linear-gradient(90deg, oklch(0.44 0.18 250), oklch(0.53 0.18 160))` }} />
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[oklch(0.44_0.18_250)]/5 blur-xl" />

                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Regional Market Insight</div>
                    <div className="mt-0.5 font-display text-sm font-bold text-foreground">{insight.region}</div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={cn(
                      "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                      insight.priority === "HIGH"
                        ? "bg-[oklch(0.54_0.23_25)]/10 text-[oklch(0.45_0.20_25)]"
                        : "bg-[oklch(0.64_0.17_68)]/10 text-[oklch(0.50_0.14_68)]"
                    )}>
                      {insight.priority} PRIORITY
                    </span>
                    <span className="text-[10px] text-muted-foreground">Confidence: {insight.confidence}%</span>
                  </div>
                </div>

                <p className="text-[12px] leading-relaxed text-muted-foreground border-l-2 border-[oklch(0.44_0.18_250)]/30 pl-3">
                  {insight.insight}
                </p>

                <div className="mt-4">
                  <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Recommended Actions</div>
                  <ul className="space-y-1.5">
                    {insight.actions.map((action, ai) => (
                      <li key={ai} className="flex items-start gap-2 text-[11px] text-foreground">
                        <ArrowRight className="h-3 w-3 mt-0.5 shrink-0 text-[oklch(0.44_0.18_250)]" />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── SECTION 10: Report Generator ──────────────────────────── */}
        <Section id="section-reports" label="REPORT GENERATOR" icon={FileText}>
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex flex-wrap gap-3 mb-5">
              {[
                { id: "weekly", label: "Generate Weekly Report", icon: Calendar, desc: "7-day market summary" },
                { id: "crop", label: "Generate Crop Analysis", icon: Wheat, desc: "Per-commodity deep dive" },
                { id: "risk", label: "Generate Risk Report", icon: ShieldAlert, desc: "Full risk assessment" },
              ].map(btn => (
                <button
                  key={btn.id}
                  id={`report-btn-${btn.id}`}
                  onClick={() => { setReportType(btn.id); setShowReportModal(true); }}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3 text-left hover:border-[oklch(0.44_0.18_250)]/40 hover:bg-[oklch(0.44_0.18_250)]/5 transition-all"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-[oklch(0.44_0.18_250)]/12 group-hover:bg-[oklch(0.44_0.18_250)]/18 transition-colors">
                    <btn.icon className="h-4.5 w-4.5 text-[oklch(0.44_0.18_250)]" />
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-foreground">{btn.label}</div>
                    <div className="text-[10px] text-muted-foreground">{btn.desc}</div>
                  </div>
                  <ArrowRight className="ml-2 h-3.5 w-3.5 text-muted-foreground group-hover:text-[oklch(0.44_0.18_250)] transition-colors" />
                </button>
              ))}
            </div>

            {/* Recent reports */}
            <div>
              <div className="mb-2.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Recent Reports</div>
              <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
                {([
                  { name: "Tamil Nadu Weekly Market Report — W23", date: "Jun 8, 2026", type: "Weekly", pdfType: "weekly", size: "2.4 MB" },
                  { name: "Tomato Crop Analysis — June 2026",       date: "Jun 5, 2026", type: "Crop",   pdfType: "crop",   size: "1.8 MB" },
                  { name: "Q2 Regional Risk Assessment",            date: "May 30, 2026",type: "Risk",   pdfType: "risk",   size: "3.1 MB" },
                ] as const).map((r, i) => (
                  <div key={i} className="flex flex-wrap items-center gap-3 px-4 py-2.5 hover:bg-muted/30 transition-colors">
                    <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[12px] font-medium text-foreground truncate">{r.name}</div>
                      <div className="text-[10px] text-muted-foreground">{r.date} · {r.size}</div>
                    </div>
                    <span className="text-[9px] font-bold uppercase rounded-full px-2 py-0.5 bg-[oklch(0.44_0.18_250)]/10 text-[oklch(0.38_0.17_250)]">{r.type}</span>
                    <button
                      id={`download-report-${i}`}
                      title={`Download ${r.name} as PDF`}
                      onClick={() => downloadPDF(r.pdfType, selectedRegion)}
                      className="text-muted-foreground hover:text-[oklch(0.44_0.18_250)] transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

      </div>

      {/* ── Report Modal ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {showReportModal && reportType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm px-4"
            onClick={() => setShowReportModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-overlay"
              onClick={e => e.stopPropagation()}
            >
              <div className="border-b border-border px-6 py-4 flex items-center justify-between">
                <div>
                  <div className="font-display text-base font-bold text-foreground">
                    {reportType === "weekly" ? "Weekly Market Report" : reportType === "crop" ? "Crop Analysis Report" : "Regional Risk Report"}
                  </div>
                  <div className="text-[11px] text-muted-foreground">Tamil Nadu · {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
                </div>
                <button onClick={() => setShowReportModal(false)} className="text-muted-foreground hover:text-foreground transition-colors text-xl font-light">✕</button>
              </div>
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                <ReportPreview type={reportType} region={selectedRegion} />
              </div>
              <div className="border-t border-border px-6 py-4 flex justify-end gap-3">
                <button onClick={() => setShowReportModal(false)} className="h-8 px-4 text-xs font-semibold rounded-lg border border-border bg-muted/30 text-foreground hover:bg-muted transition-colors">Close</button>
                <button
                  id="report-download-pdf"
                  onClick={() => downloadPDF(reportType!, selectedRegion)}
                  className="h-8 px-4 text-xs font-semibold rounded-lg bg-[oklch(0.44_0.18_250)] text-white hover:bg-[oklch(0.40_0.18_250)] transition-colors flex items-center gap-1.5"
                >
                  <Download className="h-3.5 w-3.5" /> Download PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

// ── Helper Sub-components ─────────────────────────────────────────────────

function Section({ id, label, icon: Icon, children }: { id: string; label: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <section id={id} className="space-y-3">
      <div className="flex items-center gap-2.5">
        <div className="grid h-6 w-6 place-items-center rounded-md bg-[oklch(0.44_0.18_250)]/12">
          <Icon className="h-3.5 w-3.5 text-[oklch(0.44_0.18_250)]" />
        </div>
        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
        <div className="flex-1 h-px bg-border" />
      </div>
      {children}
    </section>
  );
}

function SupplyBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] mb-1">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className="font-bold tabnum" style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function RecBadge({ rec }: { rec: string }) {
  const cfg: Record<string, { bg: string; text: string }> = {
    Recommended: { bg: "oklch(0.53 0.18 160)/12", text: "oklch(0.40 0.15 160)" },
    Good:        { bg: "oklch(0.44 0.18 250)/12",  text: "oklch(0.38 0.17 250)" },
    Watch:       { bg: "oklch(0.64 0.17 68)/12",   text: "oklch(0.50 0.14 68)" },
    Avoid:       { bg: "oklch(0.54 0.23 25)/12",   text: "oklch(0.45 0.20 25)" },
  };
  const c = cfg[rec] ?? cfg.Watch;
  return (
    <span
      className="inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
      style={{ background: `oklch(from ${c.bg})`, color: c.text }}
    >
      {rec}
    </span>
  );
}

function ReportPreview({ type, region }: { type: string; region: string }) {
  const sections = type === "weekly"
    ? [
        { title: "Executive Summary", content: `Weekly market performance for ${region} indicates a net positive trend with 87% supply stability. 245 markets monitored across 8 major districts.` },
        { title: "Price Movement Analysis", content: "Tomato prices surged 8% in Chennai due to supply constraints. Onion prices saw downward pressure with 15% decline forecast. Rice and wheat remained stable within ±3% range." },
        { title: "Supply Chain Status", content: "Total daily arrivals reached 42,500 tons, up 8% from previous week. 4 major corridor delays reported; alternate routing activated for Madurai-Chennai route." },
        { title: "Risk Assessment", content: "Overall market risk classified as MEDIUM. 5 high-risk zones identified. Price crash warning issued for onion belt. Weather disruption alert active for coastal districts." },
        { title: "Recommendations", content: "1. Redirect tomato supply from Salem to Chennai. 2. Activate NAFED buffer for onion price stabilization. 3. Review cold storage capacity utilization across Krishnagiri region." },
      ]
    : type === "crop"
    ? [
        { title: "Crop Portfolio Overview", content: "68 active crop varieties monitored this season. Tomato, Onion, and Rice account for 65% of total market value. Cotton exports performing above seasonal average." },
        { title: "Tomato Analysis", content: "Production: 80% of target. Demand Index: 95/100. Price: ₹2,600/q (Chennai). Shortage risk in 5-7 days. Recommend MSP floor activation." },
        { title: "Onion Analysis", content: "Arrival Surge: +45% above average. Price Forecast: -15% in 3 days. Recommend cold storage activation and export facilitation." },
        { title: "Seasonal Forecast", content: "Kharif season outlook: Normal to above-normal rainfall expected. Paddy cultivation area projected to increase by 8%. Groundnut production may see 12% decline due to late monsoon entry." },
      ]
    : [
        { title: "Regional Risk Summary", content: `Risk assessment for ${region} as of ${new Date().toLocaleDateString("en-IN")}. Overall risk score: 42/100 (Medium). Trend: Stable with localized concerns.` },
        { title: "Price Risk (35%)", content: "Onion and tomato face the highest price volatility. 3 commodities at red-alert level. MSP compliance rate: 78% across monitored APMCs." },
        { title: "Supply Risk (70%)", content: "Tomato supply deficit emerging in North TN districts. Wheat procurement below target. Rice supply stable with good buffer stock." },
        { title: "Weather Risk (20%)", content: "IMD outlook: Low probability of extreme events for next 7 days. Coastal Tamil Nadu on moderate alert. Irrigation status normal for 80% of agricultural zones." },
        { title: "Transport Risk (45%)", content: "NH-785 congestion causing supply chain disruptions. Railway freight capacity at 85%. 2 major collection centers facing connectivity issues." },
        { title: "Mitigation Plan", content: "1. Pre-position emergency supply buffers in 5 high-risk districts. 2. Activate alternate transport corridors. 3. Enhance digital monitoring of at-risk markets. 4. Coordinate with state PWD for road restoration timeline." },
      ];

  return (
    <div className="space-y-4 font-[Inter]">
      {/* Report header */}
      <div className="rounded-lg border border-[oklch(0.44_0.18_250)]/25 bg-[oklch(0.44_0.18_250)]/5 px-5 py-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-[oklch(0.38_0.17_250)]">SmartAg Ops · Government Intelligence</div>
            <div className="mt-1 font-display text-lg font-bold text-foreground">
              {type === "weekly" ? "Weekly Regional Market Report" : type === "crop" ? "Crop Portfolio Analysis" : "Regional Risk Assessment"}
            </div>
            <div className="text-[12px] text-muted-foreground">{region} · Generated {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-muted-foreground">Confidence</div>
            <div className="font-display text-xl font-bold text-[oklch(0.40_0.15_160)]">89%</div>
          </div>
        </div>
      </div>

      {sections.map((s, i) => (
        <div key={i} className="border-l-2 border-[oklch(0.44_0.18_250)]/30 pl-4">
          <div className="mb-1 text-[11px] font-bold text-foreground">{s.title}</div>
          <p className="text-[12px] leading-relaxed text-muted-foreground">{s.content}</p>
        </div>
      ))}
    </div>
  );
}
