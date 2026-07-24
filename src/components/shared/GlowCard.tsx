"use client";

import { useRef, useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: number;
}

export function GlowCard({
  children,
  className,
  glowColor = "rgba(99,102,241,0.3)",
  intensity = 0.15,
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowStyle, setGlowStyle] = useState({});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowStyle({
      background: `radial-gradient(300px circle at ${x}px ${y}px, ${glowColor}, transparent 70%)`,
    });
  };

  const handleMouseLeave = () => {
    setGlowStyle({});
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.08] bg-surface-elevated",
        "transition-all duration-300",
        className
      )}
      whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.16)" }}
      transition={{ duration: 0.2 }}
    >
      {/* Glow overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-70 transition-opacity duration-300"
        style={glowStyle}
      />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
