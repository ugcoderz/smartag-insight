export type PortalRole = "farmer" | "gov";

const ROLE_KEY = "userRole";

export function getStoredRole(): PortalRole | null {
  if (typeof localStorage === "undefined") return null;
  const role = localStorage.getItem(ROLE_KEY);
  if (role === "gov" || role === "farmer") return role;
  return null;
}

export function setPortalRole(portal: PortalRole) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(ROLE_KEY, portal);
}

export function signOut(portal: PortalRole = "farmer") {
  if (typeof localStorage !== "undefined") {
    localStorage.removeItem(ROLE_KEY);
  }
  window.location.href = portal === "gov" ? "/gov-auth" : "/auth";
}

export function enterFarmerPortal() {
  setPortalRole("farmer");
}

export function enterGovPortal() {
  setPortalRole("gov");
}
