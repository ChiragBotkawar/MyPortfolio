"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Layout
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { CommandPalette } from "@/components/layout/CommandPalette";

// Sections
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ContactSection } from "@/components/sections/ContactSection";

// Hooks
import { useCommandPalette, useKonamiCode } from "@/hooks";

// Section divider
function Divider() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </div>
  );
}

export default function HomePage() {
  const { open, setOpen } = useCommandPalette();

  // Konami code easter egg
  useKonamiCode(() => {
    document.body.classList.add("konami-active");
    console.log(
      "%c🎉 You found the Easter Egg! You're a true developer.",
      "color: #6366f1; font-size: 18px; font-weight: bold;"
    );
    setTimeout(() => document.body.classList.remove("konami-active"), 500);
  });

  // Dev console easter egg
  useEffect(() => {
    console.log(
      `%c
   ██████╗██╗  ██╗██╗██████╗  █████╗  ██████╗
  ██╔════╝██║  ██║██║██╔══██╗██╔══██╗██╔════╝
  ██║     ███████║██║██████╔╝███████║██║  ███╗
  ██║     ██╔══██║██║██╔══██╗██╔══██║██║   ██║
  ╚██████╗██║  ██║██║██║  ██║██║  ██║╚██████╔╝
   ╚═════╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝

  👋 Hey developer! You found the secret console message.

  📧 chiragbotkawar123@gmail.com
  🔗 linkedin.com/in/chiragbotkawar
  🐙 github.com/chiragbotkawar

  I see you're curious. Let's build something together! 🚀
      `,
      "color: #6366f1; font-family: monospace;"
    );
  }, []);

  return (
    <>
      {/* Custom cursor */}
      <CustomCursor />

      {/* Command palette */}
      <CommandPalette open={open} onClose={() => setOpen(false)} />

      {/* Navbar */}
      <Navbar onCommandPaletteOpen={() => setOpen(true)} />

      {/* Main content */}
      <main>
        <HeroSection />
        <Divider />
        <AboutSection />
        <Divider />
        <ExperienceSection />
        <Divider />
        <ProjectsSection />
        <Divider />
        <SkillsSection />
        <Divider />
        <GitHubSection />
        <Divider />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
