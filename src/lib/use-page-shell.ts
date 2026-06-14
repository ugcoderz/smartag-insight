import { useRouterState } from "@tanstack/react-router";
import { usePortal } from "@/lib/portal";
import { govCopyFor } from "@/lib/gov-page-copy";

export function usePageShell(farmer: { title: string; subtitle: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { isGovPortal } = usePortal();

  if (isGovPortal) {
    const copy = govCopyFor(pathname);
    return {
      title: copy.title,
      subtitle: copy.subtitle,
      govBadge: copy.badge,
      isGovPortal: true,
    };
  }

  return {
    title: farmer.title,
    subtitle: farmer.subtitle,
    govBadge: undefined,
    isGovPortal: false,
  };
}
