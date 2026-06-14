import { Link, useRouterState } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  LineChart,
  TrendingUp,
  ShieldAlert,
  Sparkles,
  FileBarChart,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useI18n } from "@/lib/i18n";
import { BrandLogo } from "@/components/brand-logo";
import { usePortal } from "@/lib/portal";
import { signOut } from "@/lib/auth";

type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;
  ai?: boolean;
};

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (p: string) => pathname === p || pathname.startsWith(`${p}/`);
  const { t } = useI18n();
  const { isGovPortal, dashboardPath, settingsPath } = usePortal();

  const navItems: NavItem[] = [
    {
      title: isGovPortal ? "Command Center" : t("nav_dashboard"),
      url: dashboardPath,
      icon: LayoutDashboard,
    },
    { title: t("nav_market"), url: "/market", icon: LineChart },
    { title: t("nav_forecast"), url: "/forecast", icon: TrendingUp },
    { title: t("nav_risk"), url: "/risk", icon: ShieldAlert },
    { title: t("nav_advisor"), url: "/advisor", icon: Sparkles, ai: true },
    { title: t("nav_reports"), url: "/reports", icon: FileBarChart },
    { title: t("nav_settings"), url: settingsPath, icon: Settings },
  ];

  return (
    <Sidebar collapsible="icon" className="sidebar-surface border-r border-sidebar-border bg-sidebar shadow-none">
      <SidebarHeader className="border-b border-sidebar-border px-0 py-0">
        <div className="flex items-center gap-2.5 px-3 py-3.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <BrandLogo size="md" />
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <div className="truncate text-[13px] font-bold tracking-tight text-foreground">
              SmartAg Ops
            </div>
            <div className="flex items-center gap-1.5 truncate text-[9px] font-bold uppercase tracking-[0.12em] text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              {isGovPortal ? "Government Portal" : "Farmer Portal"}
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-0 py-3 group-data-[collapsible=icon]:px-1">
        <SidebarMenu className="gap-0.5 px-1 group-data-[collapsible=icon]:items-center">
          {navItems.map((item) => {
            const active = isActive(item.url);
            const isAi = item.ai;

            return (
              <SidebarMenuItem
                key={item.url}
                className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center"
              >
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.title}
                  className={cn(
                    "relative mx-1 h-9 rounded-lg px-2.5 text-[12.5px] font-semibold transition-all duration-150",
                    "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
                    "group-data-[collapsible=icon]:!mx-0 group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center",
                    active && !isAi && "bg-primary/10 text-primary hover:bg-primary/12 hover:text-primary",
                    active && isAi && "gradient-ai text-white shadow-glow-green hover:text-white",
                  )}
                >
                  <Link
                    to={item.url}
                    className="flex w-full items-center gap-2.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0"
                  >
                    {active && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-primary group-data-[collapsible=icon]:hidden" />
                    )}
                    <item.icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active && !isAi && "text-primary",
                        active && isAi && "text-white",
                        !active && "text-muted-foreground/80",
                      )}
                    />
                    <span className="truncate group-data-[collapsible=icon]:hidden">{item.title}</span>
                    {isAi && (
                      <span
                        className={cn(
                          "ml-auto shrink-0 rounded-md px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider group-data-[collapsible=icon]:hidden",
                          active
                            ? "bg-white/20 text-white/90"
                            : "bg-[oklch(0.520_0.210_260)]/10 text-[oklch(0.480_0.18_260)]",
                        )}
                      >
                        AI
                      </span>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border px-0 py-0">
        <div className="px-3 py-3 group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:py-2">
          <div className="flex items-center gap-2.5 group-data-[collapsible=icon]:justify-center">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg gradient-ai text-[10px] font-bold text-white shadow-glow-green">
              {isGovPortal ? "SR" : "RK"}
            </div>
            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <div className="truncate text-[12px] font-semibold text-foreground">
                {isGovPortal ? "Dr. S. K. Raman" : "Rajesh Kumar"}
              </div>
              <div className="truncate text-[10px] font-medium text-muted-foreground">
                {isGovPortal ? "State Dept · Active" : "Enterprise · Active"}
              </div>
            </div>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary group-data-[collapsible=icon]:hidden" />
          </div>

          <SidebarMenu className="mt-2 gap-0 group-data-[collapsible=icon]:items-center">
            <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
              <SidebarMenuButton
                tooltip="Sign out"
                onClick={() => signOut(isGovPortal ? "gov" : "farmer")}
                className={cn(
                  "h-8 rounded-lg text-[12px] font-semibold text-muted-foreground",
                  "hover:bg-destructive/10 hover:text-destructive",
                  "group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-center",
                )}
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" />
                <span className="group-data-[collapsible=icon]:hidden">Sign out</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
