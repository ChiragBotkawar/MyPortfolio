"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS } from "@/constants/data";
import { SectionWrapper, GridBackground } from "@/components/shared/SectionWrapper";
import { GlowCard } from "@/components/shared/GlowCard";
import { GradientText } from "@/components/shared/TextReveal";
import { cn } from "@/lib/utils";

type SkillCategory = keyof typeof SKILLS;

const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Frontend: "#6366f1",
  Backend: "#8b5cf6",
  Database: "#06b6d4",
  Tools: "#ec4899",
  Practices: "#f59e0b",
};

const CATEGORY_ICONS: Record<SkillCategory, string> = {
  Frontend: "⚡",
  Backend: "🔧",
  Database: "🗄️",
  Tools: "🛠️",
  Practices: "📋",
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("Frontend");
  const categories = Object.keys(SKILLS) as SkillCategory[];

  return (
    <SectionWrapper
      id="skills"
      label="Skills"
      title="What I Work With"
      subtitle="A toolkit built through real projects, internships, and relentless learning."
      className="bg-[#0A0A0A]"
    >
      <GridBackground />

      {/* Category tabs */}
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200",
              activeCategory === cat
                ? "text-white shadow-lg"
                : "border border-white/[0.08] bg-white/[0.04] text-white/50 hover:text-white"
            )}
            style={
              activeCategory === cat
                ? {
                    background: `${CATEGORY_COLORS[cat]}20`,
                    border: `1px solid ${CATEGORY_COLORS[cat]}40`,
                    color: CATEGORY_COLORS[cat],
                    boxShadow: `0 0 20px ${CATEGORY_COLORS[cat]}20`,
                  }
                : {}
            }
          >
            <span>{CATEGORY_ICONS[cat]}</span>
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Skills grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {SKILLS[activeCategory].map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              color={CATEGORY_COLORS[activeCategory]}
              index={i}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* All skills cloud */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-16 text-center"
      >
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/20">
          All Technologies
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.values(SKILLS)
            .flat()
            .map((skill, i) => (
              <motion.span
                key={`${skill.name}-${i}`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.02 }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="cursor-default rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-xs text-white/40 transition-all hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-indigo-300"
              >
                {skill.name}
              </motion.span>
            ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

function SkillCard({
  skill,
  color,
  index,
}: {
  skill: { name: string; level: number };
  color: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <GlowCard glowColor={`${color}30`} className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-white">{skill.name}</span>
          <span className="text-xs font-mono" style={{ color }}>
            {skill.level}%
          </span>
        </div>

        {/* Progress track */}
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="absolute left-0 top-0 h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.06 + 0.2, ease: "easeOut" }}
          />
          {/* Glow dot at end */}
          <motion.div
            className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full"
            style={{
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
            initial={{ left: 0 }}
            whileInView={{ left: `calc(${skill.level}% - 5px)` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.06 + 0.2, ease: "easeOut" }}
          />
        </div>

        {/* Level label */}
        <div className="mt-2">
          <span
            className="text-[10px] font-medium"
            style={{ color: `${color}80` }}
          >
            {skill.level >= 90
              ? "Expert"
              : skill.level >= 80
              ? "Advanced"
              : skill.level >= 70
              ? "Proficient"
              : "Learning"}
          </span>
        </div>
      </GlowCard>
    </motion.div>
  );
}
