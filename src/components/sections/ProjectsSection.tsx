"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/constants/data";
import { SectionWrapper, GridBackground } from "@/components/shared/SectionWrapper";
import { GlowCard } from "@/components/shared/GlowCard";
import { TechBadge } from "@/components/shared/TechBadge";
import { GradientText } from "@/components/shared/TextReveal";
import { MagneticButton } from "@/components/shared/MagneticButton";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const activeProject = PROJECTS.find((p) => p.id === selectedProject);

  return (
    <SectionWrapper
      id="projects"
      label="Projects"
      title="Things I've Built"
      subtitle="Real-world applications built with modern tech — from concept to deployment."
      className="bg-[#0A0A0A]"
    >
      <GridBackground />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onOpen={() => setSelectedProject(project.id)}
          />
        ))}
      </div>

      {/* Case study modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <GlowCard
        glowColor={`${project.color}40`}
        className="group h-full cursor-pointer overflow-hidden"
      >
        {/* Card top gradient strip */}
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, ${project.color}, ${project.color}80)`,
          }}
        />

        <div className="p-6 flex flex-col h-full">
          {/* Category + links */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-white/30 uppercase tracking-wider">
              {project.category}
            </span>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.05] text-white/50 hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.05] text-white/50 hover:text-white transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Project preview visual */}
          <div
            className={`relative mb-5 h-40 rounded-xl bg-gradient-to-br ${project.gradient} border border-white/[0.06] overflow-hidden`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="text-6xl font-display font-bold opacity-10"
                style={{ color: project.color }}
              >
                {project.title.charAt(0)}
              </div>
            </div>
            {/* Animated grid inside preview */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            {/* Floating UI elements mock */}
            <div className="absolute bottom-3 left-3 right-3 flex gap-2">
              {[40, 60, 30].map((w, i) => (
                <div
                  key={i}
                  className="h-1.5 rounded-full opacity-30"
                  style={{ width: `${w}%`, background: project.color }}
                />
              ))}
            </div>
          </div>

          {/* Title & tagline */}
          <h3 className="text-xl font-display font-bold text-white mb-1">
            {project.title}
          </h3>
          <p className="text-xs font-mono mb-3" style={{ color: project.color }}>
            {project.tagline}
          </p>
          <p className="text-sm text-white/50 leading-relaxed flex-1 mb-4">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((t, i) => (
              <TechBadge key={t} label={t} size="sm" delay={i * 0.05} />
            ))}
            {project.tech.length > 4 && (
              <TechBadge label={`+${project.tech.length - 4} more`} size="sm" />
            )}
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2 text-center"
              >
                <p
                  className="text-sm font-bold font-mono"
                  style={{ color: project.color }}
                >
                  {m.value}
                </p>
                <p className="text-[10px] text-white/30 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Case study CTA */}
          <button
            onClick={onOpen}
            className="group/btn flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] py-2.5 text-sm font-medium text-white/50 transition-all hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:text-indigo-300"
          >
            View Case Study
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </GlowCard>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof PROJECTS)[0];
  onClose: () => void;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed inset-x-4 top-1/2 z-[101] max-h-[85vh] max-w-2xl -translate-y-1/2 overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0f0f13] shadow-2xl sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full"
      >
        {/* Header gradient */}
        <div
          className="h-1.5 w-full"
          style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}60)` }}
        />

        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-display font-bold text-white">{project.title}</h2>
              <p className="text-sm font-mono mt-1" style={{ color: project.color }}>
                {project.tagline}
              </p>
            </div>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-white/40 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="text-sm text-white/60 leading-relaxed mb-6">{project.longDescription}</p>

          {/* Features */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-3">
              Key Features
            </h3>
            <ul className="space-y-2">
              {project.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                  <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: project.color }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Metrics */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-center"
              >
                <p className="text-lg font-bold font-mono" style={{ color: project.color }}>
                  {m.value}
                </p>
                <p className="text-xs text-white/30 mt-1">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Tech stack */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-3">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <TechBadge key={t} label={t} size="sm" variant="glow" delay={i * 0.04} />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.05] py-3 text-sm font-medium text-white/70 transition-all hover:bg-white/[0.08] hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-white transition-all"
              style={{ background: project.color }}
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
}
