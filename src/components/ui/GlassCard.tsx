"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glowColor?: "blue" | "purple" | "green" | "none";
  delay?: number;
  animate?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className,
  hover = true,
  glowColor = "blue",
  delay = 0,
  animate = true,
  onClick,
}: GlassCardProps) {
  const glowMap = {
    blue: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.12)]",
    purple: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(139,92,246,0.12)]",
    green: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(34,197,94,0.12)]",
    none: "",
  };

  const Comp = animate ? motion.div : "div";
  const animProps = animate
    ? {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay },
      }
    : {};

  return (
    <Comp
      {...animProps}
      onClick={onClick}
      className={cn(
        "glass-card rounded-2xl",
        hover && "transition-all duration-300 ease-out",
        hover && "hover:-translate-y-1",
        hover && glowMap[glowColor],
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </Comp>
  );
}
