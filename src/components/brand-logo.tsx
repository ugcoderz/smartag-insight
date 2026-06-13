import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "h-8 w-8", icon: "h-4 w-4", rounded: "rounded-lg" },
  md: { box: "h-9 w-9", icon: "h-[18px] w-[18px]", rounded: "rounded-xl" },
  lg: { box: "h-10 w-10", icon: "h-5 w-5", rounded: "rounded-xl" },
} as const;

export function BrandLogo({
  size = "md",
  className,
}: {
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center gradient-emerald shadow-glow-green",
        s.box,
        s.rounded,
        className,
      )}
      aria-hidden
    >
      <Leaf className={cn(s.icon, "text-white")} strokeWidth={2.25} fill="currentColor" fillOpacity={0.15} />
    </div>
  );
}
