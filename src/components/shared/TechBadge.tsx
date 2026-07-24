"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "glow" | "outline";
  delay?: number;
}

const sizeMap = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1.5 text-sm",
  lg: "px-4 py-2 text-base",
};

const variantMap = {
  default:
    "bg-white/[0.06] border border-white/[0.1] text-white/70 hover:bg-white/[0.1] hover:text-white",
  glow:
    "bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-500/50",
  outline:
    "bg-transparent border border-white/20 text-white/60 hover:border-white/40 hover:text-white",
};

export function TechBadge({
  label,
  className,
  size = "md",
  variant = "default",
  delay = 0,
}: TechBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center rounded-full font-medium transition-all duration-200 cursor-default",
        sizeMap[size],
        variantMap[variant],
        className
      )}
    >
      {label}
    </motion.span>
  );
}

// Marquee tech strip
interface TechMarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

export function TechMarquee({ items, reverse = false, className }: TechMarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        "relative flex overflow-hidden",
        className
      )}
    >
      <div
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-3",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 text-sm text-white/40 font-mono"
          >
            {item}
          </span>
        ))}
      </div>
      <div
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-3",
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        )}
        aria-hidden
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 text-sm text-white/40 font-mono"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
