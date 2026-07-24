"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, ExternalLink, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/constants/data";
import { SectionWrapper, GridBackground } from "@/components/shared/SectionWrapper";
import { GlowCard } from "@/components/shared/GlowCard";
import { TechBadge } from "@/components/shared/TechBadge";
import { GradientText } from "@/components/shared/TextReveal";

export function ExperienceSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <SectionWrapper
      id="experience"
      label="Experience"
      title="Where I've Worked"
      subtitle="Real-world engineering experience across startups and tech companies."
      className="bg-surface"
    >
      <GridBackground />

      {/* Desktop: vertical timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 top-0 bottom-0 hidden lg:block w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent" />

        <div className="space-y-12">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              index={i}
              isActive={activeId === exp.id}
              onToggle={() => setActiveId(activeId === exp.id ? null : exp.id)}
            />
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { value: "3", label: "Companies" },
          { value: "2024", label: "Latest Role" },
          { value: "25%", label: "API Speed Gain" },
          { value: "∞", label: "Learning" },
        ].map((item) => (
          <GlowCard key={item.label} className="p-4 text-center">
            <p className="text-2xl font-display font-bold">
              <GradientText from="#6366f1" to="#8b5cf6">{item.value}</GradientText>
            </p>
            <p className="mt-1 text-xs text-white/40">{item.label}</p>
          </GlowCard>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}

function ExperienceCard({
  exp,
  index,
  isActive,
  onToggle,
}: {
  exp: (typeof EXPERIENCES)[0];
  index: number;
  isActive: boolean;
  onToggle: () => void;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 ${
        isEven ? "" : "lg:[direction:rtl]"
      }`}
    >
      {/* Content side */}
      <div className={`${isEven ? "lg:pr-16" : "lg:pl-16 [direction:ltr]"}`}>
        <GlowCard
          glowColor={`${exp.color}40`}
          className="cursor-pointer"
        >
          <div className="p-6" onClick={onToggle}>
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: `${exp.color}15`,
                    border: `1px solid ${exp.color}30`,
                  }}
                >
                  <Briefcase className="h-4 w-4" style={{ color: exp.color }} />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm">{exp.company}</h3>
                  <p className="text-xs text-white/50">{exp.role}</p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-1.5 text-xs text-white/30">
                  <Calendar className="h-3 w-3" />
                  <span>{exp.period}</span>
                </div>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                  style={{
                    background: `${exp.color}15`,
                    color: exp.color,
                  }}
                >
                  {exp.type}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4 text-sm text-white/50 leading-relaxed">{exp.description}</p>

            {/* Toggle */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {exp.tech.slice(0, 3).map((t) => (
                  <TechBadge key={t} label={t} size="sm" variant="glow" />
                ))}
                {exp.tech.length > 3 && (
                  <TechBadge label={`+${exp.tech.length - 3}`} size="sm" />
                )}
              </div>
              <motion.div
                animate={{ rotate: isActive ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-4 w-4 text-white/30" />
              </motion.div>
            </div>

            {/* Expandable achievements */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 pt-4 border-t border-white/[0.06]">
                    <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/30">
                      Key Achievements
                    </p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-white/60"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{ color: exp.color }}
                          />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </GlowCard>
      </div>

      {/* Timeline node (desktop) */}
      <div className="absolute left-1/2 top-8 hidden -translate-x-1/2 lg:flex">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: index * 0.1 + 0.2 }}
          className="relative flex h-5 w-5 items-center justify-center"
        >
          <div
            className="h-full w-full rounded-full border-2"
            style={{
              borderColor: exp.color,
              background: `${exp.color}20`,
              boxShadow: `0 0 12px ${exp.color}50`,
            }}
          />
        </motion.div>
      </div>

      {/* Empty side (for alternating layout) */}
      <div className="hidden lg:block" />
    </motion.div>
  );
}
