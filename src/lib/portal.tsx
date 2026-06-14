import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getStoredRole, type PortalRole } from "@/lib/auth";

const GOV_PATHS = ["/government", "/gov-settings", "/gov-auth"];
const FARMER_PATHS = ["/dashboard", "/settings", "/auth"];

function matchesPath(pathname: string, paths: string[]) {
  return paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function usePortal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [role, setRole] = useState<PortalRole>(() => getStoredRole() ?? "farmer");

  useEffect(() => {
    setRole(getStoredRole() ?? "farmer");
  }, [pathname]);

  const onGovPath = matchesPath(pathname, GOV_PATHS);
  const onFarmerPath = matchesPath(pathname, FARMER_PATHS);

  // Route takes priority so /dashboard always renders farmer portal UI.
  const isGovPortal = onGovPath ? true : onFarmerPath ? false : role === "gov";

  const dashboardPath = isGovPortal ? "/government" : "/dashboard";
  const settingsPath = isGovPortal ? "/gov-settings" : "/settings";

  return { isGovPortal, role, dashboardPath, settingsPath };
}
