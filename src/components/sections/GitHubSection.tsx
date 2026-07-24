"use client";

import { motion } from "framer-motion";
import { Github, Star, GitFork, Code2, Activity, ExternalLink } from "lucide-react";
import { SectionWrapper, GridBackground } from "@/components/shared/SectionWrapper";
import { GlowCard } from "@/components/shared/GlowCard";
import { GradientText } from "@/components/shared/TextReveal";
import { SITE_CONFIG } from "@/constants/data";
import Image from "next/image";

const GITHUB_STATS = [
  { label: "Repositories", value: "20+", icon: Code2, color: "#6366f1" },
  { label: "Contributions", value: "500+", icon: Activity, color: "#8b5cf6" },
  { label: "Stars Earned", value: "50+", icon: Star, color: "#06b6d4" },
  { label: "Forks", value: "15+", icon: GitFork, color: "#ec4899" },
];

// Simulated contribution grid
function ContributionGrid() {
  const weeks = 26;
  const days = 7;
  const levels = [0, 1, 2, 3, 4] as const;

  const getLevel = () => {
    const r = Math.random();
    if (r > 0.85) return 4;
    if (r > 0.7) return 3;
    if (r > 0.55) return 2;
    if (r > 0.35) return 1;
    return 0;
  };

  const colorMap = {
    0: "#161b22",
    1: "#0e4429",
    2: "#006d32",
    3: "#26a641",
    4: "#39d353",
  };

  // Stable seeded grid (no random on each render)
  const grid = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const seed = (w * 7 + d) * 9301 + 49297;
      const r = (seed % 233280) / 233280;
      if (r > 0.85) return 4;
      if (r > 0.7) return 3;
      if (r > 0.55) return 2;
      if (r > 0.35) return 1;
      return 0;
    })
  );

  return (
    <div className="flex gap-1 overflow-x-auto pb-2">
      {grid.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {week.map((level, di) => (
            <motion.div
              key={di}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: (wi * 7 + di) * 0.002,
                duration: 0.2,
              }}
              whileHover={{ scale: 1.4 }}
              className="h-2.5 w-2.5 rounded-sm cursor-pointer"
              style={{ backgroundColor: colorMap[level as keyof typeof colorMap] }}
              title={`Level ${level} activity`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export function GitHubSection() {
  return (
    <SectionWrapper
      id="github"
      label="GitHub"
      title="Open Source Activity"
      subtitle="Building, contributing, and shipping code consistently."
      className="bg-surface"
    >
      <GridBackground />

      {/* Stats row */}
      <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {GITHUB_STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlowCard glowColor={`${stat.color}30`} className="p-4 text-center">
                <div
                  className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    background: `${stat.color}15`,
                    border: `1px solid ${stat.color}30`,
                  }}
                >
                  <Icon className="h-4 w-4" style={{ color: stat.color }} />
                </div>
                <p className="text-xl font-display font-bold text-white">
                  <GradientText from={stat.color} to={`${stat.color}80`}>
                    {stat.value}
                  </GradientText>
                </p>
                <p className="mt-1 text-xs text-white/40">{stat.label}</p>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>

      {/* Contribution graph */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <GlowCard className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Github className="h-4 w-4 text-white/50" />
              <span className="text-sm font-medium text-white/70">Contribution Activity</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/30">
              <span>Less</span>
              {["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"].map((c) => (
                <div
                  key={c}
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: c }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
          <ContributionGrid />
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xs text-white/30">Last 6 months of activity</p>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              View on GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </GlowCard>
      </motion.div>

      {/* GitHub profile CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-8 text-center"
      >
        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-xl border border-white/[0.1] bg-white/[0.04] px-6 py-3 text-sm font-medium text-white/60 transition-all hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-white"
        >
          <Github className="h-4 w-4" />
          Explore all repositories on GitHub
          <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
