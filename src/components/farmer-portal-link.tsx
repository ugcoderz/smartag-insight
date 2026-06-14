import { Link, type LinkProps } from "@tanstack/react-router";
import { enterFarmerPortal } from "@/lib/auth";

type FarmerPortalLinkProps = LinkProps & {
  onPortalEnter?: () => void;
};

export function FarmerPortalLink({ onClick, onPortalEnter, ...props }: FarmerPortalLinkProps) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        enterFarmerPortal();
        onPortalEnter?.();
        onClick?.(e);
      }}
    />
  );
}
