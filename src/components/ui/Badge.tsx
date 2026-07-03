import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type BadgeVariant = "blue" | "purple" | "green" | "cyan" | "orange" | "red";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  blue: "badge-blue",
  purple: "badge-purple",
  green: "badge-green",
  cyan: "badge-cyan",
  orange: "bg-orange-500/10 text-orange-300 border border-orange-500/20",
  red: "bg-red-500/10 text-red-300 border border-red-500/20",
};

export function Badge({ children, variant = "blue", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantMap[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
