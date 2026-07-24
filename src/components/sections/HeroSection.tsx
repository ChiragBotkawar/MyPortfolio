"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Mail, ChevronRight, Github, Linkedin } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { GradientText } from "@/components/shared/TextReveal";
import { SITE_CONFIG, TECH_MARQUEE } from "@/constants/data";
import { TechMarquee } from "@/components/shared/TechBadge";
import { useMousePosition } from "@/hooks";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <motion.section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Animated background */}
      <div className="absolute inset-0 z-0">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Hero radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.25),transparent)]" />

        {/* Animated orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
          animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0], scale: [1, 1.1, 0.9, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl"
          animate={{ x: [0, -30, 20, 0], y: [0, 20, -30, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />

        {/* Mouse-follow glow */}
        <motion.div
          className="pointer-events-none absolute h-[600px] w-[600px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,1) 0%, transparent 70%)",
            left: mousePosition.x - 300,
            top: mousePosition.y - 300,
          }}
        />
      </div>

      {/* Floating particles */}
      <Particles />

      {/* Main content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.05] px-4 py-2 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="text-xs font-medium text-white/60">Open to new opportunities</span>
          <ChevronRight className="h-3 w-3 text-white/30" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-4 text-5xl sm:text-7xl md:text-8xl font-display font-bold tracking-tight text-white leading-none"
        >
          <span className="block">Chirag</span>
          <span className="block">
            <GradientText from="#6366f1" via="#8b5cf6" to="#06b6d4"
              className="text-5xl sm:text-7xl md:text-8xl font-display font-bold">
              Botkawar
            </GradientText>
          </span>
        </motion.h1>

        {/* Rotating titles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mb-6 h-10 flex items-center justify-center"
        >
          <span className="text-xl sm:text-2xl font-mono text-indigo-400">{">_"} </span>
          <TypeAnimation
            sequence={[
              "Software Developer", 2000,
              "Full Stack Engineer", 2000,
              "React Developer", 2000,
              "Problem Solver", 2000,
              "Tech Enthusiast", 2000,
            ]}
            repeat={Infinity}
            className="text-xl sm:text-2xl font-mono text-white/70 ml-2"
          />
        </motion.div>

        {/* Positioning statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mx-auto mb-10 max-w-2xl text-base sm:text-lg text-white/50 leading-relaxed"
        >
          I build scalable digital products that blend{" "}
          <span className="text-white/80">performance</span>,{" "}
          <span className="text-white/80">usability</span>, and{" "}
          <span className="text-white/80">modern engineering</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton
            href="#projects"
            className="group flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-400"
          >
            View Projects
            <ArrowDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
          </MagneticButton>

          <MagneticButton
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/[0.08] hover:border-white/20"
          >
            <Download className="h-4 w-4" />
            Resume
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="group flex items-center gap-2 rounded-xl border border-white/[0.08] bg-transparent px-6 py-3 text-sm font-medium text-white/60 transition-all hover:text-white hover:border-white/20"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </MagneticButton>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          {[
            { icon: Github, href: SITE_CONFIG.github, label: "GitHub" },
            { icon: Linkedin, href: SITE_CONFIG.linkedin, label: "LinkedIn" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-white/50 backdrop-blur-sm transition-all hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-400"
              aria-label={label}
            >
              <Icon className="h-4 w-4" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Tech Marquee strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-24 left-0 right-0 z-10"
      >
        <div className="relative">
          <div className="absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent" />
          <div className="absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent" />
          <TechMarquee items={TECH_MARQUEE} />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-white/20 uppercase tracking-widest">Scroll</span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: ((i * 37 + 13) % 97),
    y: ((i * 53 + 7) % 89),
    size: (i % 3) + 1,
    duration: 10 + (i % 10),
    delay: (i % 5),
  }));

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-indigo-400/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -60, 0], x: [0, 15, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
