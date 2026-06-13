import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LineChart,
  TrendingUp,
  Sprout,
  ShieldAlert,
  Sparkles,
  Calculator,
  Truck,
  Database,
  FileBarChart,
  Settings,
  Leaf,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Market Intelligence", url: "/market", icon: LineChart },
  { title: "Price Forecast", url: "/forecast", icon: TrendingUp },
  { title: "Crop Analytics", url: "/crops", icon: Sprout },
  { title: "Risk Center", url: "/risk", icon: ShieldAlert },
  { title: "AI Advisor", url: "/advisor", icon: Sparkles },
  { title: "Selling Simulator", url: "/simulator", icon: Calculator },
  { title: "Supply Chain", url: "/supply-chain", icon: Truck },
  { title: "Data Pipeline", url: "/pipeline", icon: Database },
  { title: "Reports", url: "/reports", icon: FileBarChart },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname.startsWith(p));

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg gradient-ai shadow-elevated">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <div className="truncate text-sm font-semibold text-sidebar-foreground">SmartAg Ops</div>
            <div className="truncate text-[11px] text-sidebar-foreground/60">Advisor Platform</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2 group-data-[collapsible=icon]:hidden">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground text-sm font-semibold">
            RK
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-sidebar-foreground">Rajesh K.</div>
            <div className="truncate text-[11px] text-sidebar-foreground/60">Enterprise · Active</div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
