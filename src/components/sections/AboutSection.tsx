"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, GraduationCap, Code2, Rocket, Star } from "lucide-react";
import { STATS } from "@/constants/data";
import { SectionWrapper, GridBackground } from "@/components/shared/SectionWrapper";
import { GlowCard } from "@/components/shared/GlowCard";
import { GradientText } from "@/components/shared/TextReveal";
import { useIntersectionObserver } from "@/hooks";

const TIMELINE = [
  {
    year: "2020",
    icon: GraduationCap,
    title: "Started CS Journey",
    description: "Began Computer Science studies, fell in love with problem-solving and building things with code.",
    color: "#6366f1",
  },
  {
    year: "2022",
    icon: Code2,
    title: "First React Project",
    description: "Dove deep into React.js and modern JavaScript. Built multiple projects from scratch.",
    color: "#8b5cf6",
  },
  {
    year: "2023",
    icon: Star,
    title: "Internships & Growth",
    description: "Completed internships at EXCELERATE and PARTICLE14, gaining real-world engineering experience.",
    color: "#06b6d4",
  },
  {
    year: "2024",
    icon: Rocket,
    title: "Full Stack Developer",
    description: "Mastered the full stack — React, Node.js, Express, MongoDB. Building production-ready applications.",
    color: "#ec4899",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <SectionWrapper
      id="about"
      label="About Me"
      title="The Story So Far"
      subtitle="From curious student to full-stack developer — here's how I got here."
      className="bg-[#0A0A0A]"
    >
      <GridBackground />

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
        {/* Left: Story text */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <p className="text-lg text-white/60 leading-relaxed">
              Hey! I'm{" "}
              <GradientText from="#6366f1" to="#8b5cf6" className="font-semibold text-lg">
                Chirag Sanjay Botkawar
              </GradientText>
              , a passionate Software Developer from India with a deep love for crafting elegant digital experiences.
            </p>
            <p className="text-base text-white/50 leading-relaxed">
              My journey into tech started with curiosity — I wanted to understand how the web worked, how apps were built, and how I could create something meaningful. That curiosity turned into dedication, and dedication turned into craft.
            </p>
            <p className="text-base text-white/50 leading-relaxed">
              I specialize in{" "}
              <span className="text-white/80 font-medium">React.js</span>,{" "}
              <span className="text-white/80 font-medium">Node.js</span>, and{" "}
              <span className="text-white/80 font-medium">MongoDB</span>, building full-stack applications that are fast, scalable, and user-focused. I care about clean code, thoughtful architecture, and shipping products that actually matter.
            </p>
          </motion.div>

          {/* Location + availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2">
              <MapPin className="h-3.5 w-3.5 text-indigo-400" />
              <span className="text-sm text-white/60">India</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-green-400">Available for opportunities</span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-2 gap-4 mt-2"
          >
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} delay={i * 0.1} />
            ))}
          </motion.div>
        </div>

        {/* Right: Timeline */}
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent" />
          <div className="space-y-8">
            {TIMELINE.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex gap-6 pl-14"
                >
                  {/* Icon node */}
                  <div
                    className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1]"
                    style={{
                      background: `${item.color}15`,
                      borderColor: `${item.color}30`,
                    }}
                  >
                    <Icon className="h-5 w-5" style={{ color: item.color }} />
                  </div>

                  {/* Content */}
                  <GlowCard
                    className="flex-1 p-4"
                    glowColor={`${item.color}40`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-mono text-white/30 mb-1">{item.year}</p>
                        <h3 className="font-semibold text-white text-sm">{item.title}</h3>
                        <p className="mt-1 text-xs text-white/50 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </GlowCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function StatCard({ stat, delay }: { stat: { value: string; label: string }; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <GlowCard className="p-4">
        <p className="text-2xl font-display font-bold text-white">
          <GradientText from="#6366f1" to="#8b5cf6">{stat.value}</GradientText>
        </p>
        <p className="mt-1 text-xs text-white/40">{stat.label}</p>
      </GlowCard>
    </motion.div>
  );
}
