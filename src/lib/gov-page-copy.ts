export const GOV_PAGE_COPY: Record<
  string,
  { title: string; subtitle: string; badge?: string }
> = {
  "/government": {
    title: "Command Center",
    subtitle: "Regional agricultural market monitoring and policy intelligence",
    badge: "State overview",
  },
  "/market": {
    title: "Regional Market Intelligence",
    subtitle: "State-wide mandi comparison, arrival volumes, and intervention priorities",
    badge: "245 markets monitored",
  },
  "/forecast": {
    title: "Regional Price Outlook",
    subtitle: "Multi-mandi price forecasts for supply planning and MSP decisions",
    badge: "7-day regional forecast",
  },
  "/risk": {
    title: "Risk & Early Warning",
    subtitle: "Price volatility, weather disruption, and transport risk across districts",
    badge: "Active alerts",
  },
  "/advisor": {
    title: "Policy AI Advisor",
    subtitle: "Data-grounded guidance for procurement, buffer stock, and market intervention",
    badge: "Government mode",
  },
  "/reports": {
    title: "Intelligence Reports",
    subtitle: "Weekly regional reports, crop portfolio analysis, and risk assessments",
    badge: "Export PDF",
  },
  "/gov-settings": {
    title: "Government Settings",
    subtitle: "Portal preferences, integrations, and state dataset configuration",
    badge: "Admin",
  },
};

export function govCopyFor(pathname: string) {
  const key = Object.keys(GOV_PAGE_COPY).find(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
  return key ? GOV_PAGE_COPY[key] : GOV_PAGE_COPY["/government"];
}
