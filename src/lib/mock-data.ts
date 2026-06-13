export const kpis = {
  crop: "Tomato",
  location: "Madurai Region",
  recommendedMarket: "Chennai Koyambedu",
  expectedPrice: 2600,
  expectedProfit: 52000,
  confidence: 87,
  risk: "LOW" as const,
};

export const priceForecast = [
  { day: "Day -6", actual: 2380, predicted: null, lower: null, upper: null },
  { day: "Day -5", actual: 2420, predicted: null, lower: null, upper: null },
  { day: "Day -4", actual: 2450, predicted: null, lower: null, upper: null },
  { day: "Day -3", actual: 2470, predicted: null, lower: null, upper: null },
  { day: "Day -2", actual: 2510, predicted: null, lower: null, upper: null },
  { day: "Day -1", actual: 2540, predicted: null, lower: null, upper: null },
  { day: "Today", actual: 2560, predicted: 2560, lower: 2540, upper: 2580 },
  { day: "Day +1", actual: null, predicted: 2580, lower: 2540, upper: 2620 },
  { day: "Day +2", actual: null, predicted: 2610, lower: 2560, upper: 2660 },
  { day: "Day +3", actual: null, predicted: 2650, lower: 2580, upper: 2720 },
  { day: "Day +4", actual: null, predicted: 2640, lower: 2570, upper: 2710 },
  { day: "Day +5", actual: null, predicted: 2620, lower: 2540, upper: 2700 },
  { day: "Day +6", actual: null, predicted: 2600, lower: 2510, upper: 2690 },
  { day: "Day +7", actual: null, predicted: 2580, lower: 2480, upper: 2680 },
];

export const markets = [
  { name: "Chennai Koyambedu", distance: 460, price: 2600, forecast: 8, demand: "High", risk: "Low", recommendation: "BEST" },
  { name: "Bengaluru APMC", distance: 410, price: 2520, forecast: 5, demand: "High", risk: "Low", recommendation: "GOOD" },
  { name: "Madurai Central", distance: 12, price: 2450, forecast: 2, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
  { name: "Coimbatore", distance: 220, price: 2480, forecast: 3, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
  { name: "Trichy Gandhi", distance: 140, price: 2390, forecast: -2, demand: "Low", risk: "High", recommendation: "AVOID" },
  { name: "Salem APMC", distance: 270, price: 2410, forecast: 1, demand: "Medium", risk: "Medium", recommendation: "FAIR" },
];

export const risks = [
  { name: "Price Volatility", level: "Medium", value: 58, delta: "+6%" },
  { name: "Arrival Shock", level: "High", value: 78, delta: "+18%" },
  { name: "Weather Risk", level: "Low", value: 22, delta: "-4%" },
  { name: "Transport Risk", level: "Medium", value: 49, delta: "+2%" },
];

export const riskTimeline = [
  { day: "Mon", price: 35, arrival: 60, weather: 20, transport: 40 },
  { day: "Tue", price: 40, arrival: 55, weather: 22, transport: 42 },
  { day: "Wed", price: 45, arrival: 65, weather: 25, transport: 45 },
  { day: "Thu", price: 50, arrival: 70, weather: 18, transport: 47 },
  { day: "Fri", price: 52, arrival: 72, weather: 15, transport: 48 },
  { day: "Sat", price: 55, arrival: 75, weather: 20, transport: 49 },
  { day: "Sun", price: 58, arrival: 78, weather: 22, transport: 49 },
];

export const supplyDemand = [
  { month: "Jan", supply: 240, demand: 200 },
  { month: "Feb", supply: 250, demand: 210 },
  { month: "Mar", supply: 270, demand: 230 },
  { month: "Apr", supply: 260, demand: 250 },
  { month: "May", supply: 280, demand: 270 },
  { month: "Jun", supply: 290, demand: 290 },
  { month: "Jul", supply: 300, demand: 310 },
];

export const seasonTrend = [
  { month: "Jan", price: 2100 },
  { month: "Feb", price: 2200 },
  { month: "Mar", price: 2350 },
  { month: "Apr", price: 2480 },
  { month: "May", price: 2560 },
  { month: "Jun", price: 2620 },
  { month: "Jul", price: 2600 },
  { month: "Aug", price: 2450 },
  { month: "Sep", price: 2300 },
  { month: "Oct", price: 2200 },
  { month: "Nov", price: 2150 },
  { month: "Dec", price: 2080 },
];

export const shipments = [
  { id: "SH-2041", route: "Madurai → Chennai", status: "On Time", eta: "6h 20m", delayProb: 8, load: "12 t" },
  { id: "SH-2042", route: "Madurai → Bengaluru", status: "On Time", eta: "8h 10m", delayProb: 12, load: "8 t" },
  { id: "SH-2043", route: "Trichy → Coimbatore", status: "Delayed", eta: "5h 40m", delayProb: 64, load: "6 t" },
  { id: "SH-2044", route: "Salem → Chennai", status: "On Time", eta: "7h 00m", delayProb: 18, load: "10 t" },
];

export const reports = [
  { name: "Weekly Market Report", type: "Market", date: "Jun 12, 2026", size: "1.4 MB" },
  { name: "Crop Performance Report", type: "Crop", date: "Jun 10, 2026", size: "2.1 MB" },
  { name: "Risk Summary", type: "Risk", date: "Jun 09, 2026", size: "860 KB" },
  { name: "Forecast Accuracy Report", type: "Forecast", date: "Jun 07, 2026", size: "1.2 MB" },
];
