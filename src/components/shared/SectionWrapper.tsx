"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  label?: string;
  title?: React.ReactNode;
  subtitle?: string;
}

export function SectionWrapper({
  id,
  children,
  className,
  containerClassName,
  label,
  title,
  subtitle,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn("relative py-24 md:py-32 overflow-hidden", className)}
    >
      <div className={cn("mx-auto max-w-7xl px-6 lg:px-8", containerClassName)}>
        {(label || title || subtitle) && (
          <div className="mb-16 md:mb-20">
            {label && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-4 flex items-center gap-3"
              >
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-indigo-500" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                  {label}
                </span>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-indigo-500" />
              </motion.div>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white"
              >
                {title}
              </motion.h2>
            )}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-4 max-w-2xl text-lg text-white/50"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

// Animated divider
export function SectionDivider() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

// Animated background grid
export function GridBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
