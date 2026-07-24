"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { NAV_ITEMS } from "@/constants/data";
import { useScrollDirection, useScrollProgress } from "@/hooks";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onCommandPaletteOpen: () => void;
}

export function Navbar({ onCommandPaletteOpen }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const scrollDirection = useScrollDirection();
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 origin-left"
        style={{ scaleX: scrollProgress }}
      />

      <motion.nav
        initial={{ y: -100 }}
        animate={{
          y: scrollDirection === "down" && scrolled && !mobileOpen ? -100 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.06] bg-[#0A0A0A]/80 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 border border-indigo-500/30">
                <span className="text-indigo-400 font-mono text-sm font-bold">CB</span>
              </div>
              <span className="hidden sm:block text-white font-semibold text-sm">
                Chirag Botkawar
              </span>
            </motion.button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "relative px-4 py-2 text-sm rounded-lg transition-colors duration-200",
                    activeSection === item.href.slice(1)
                      ? "text-white"
                      : "text-white/50 hover:text-white/80"
                  )}
                >
                  {activeSection === item.href.slice(1) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg bg-white/[0.06]"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <motion.button
                onClick={onCommandPaletteOpen}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="hidden sm:flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs text-white/40 hover:text-white/60 transition-colors"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>⌘K</span>
              </motion.button>

              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#contact");
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="hidden md:flex items-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-indigo-400"
              >
                Hire Me
              </motion.a>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen((prev) => !prev)}
                className="flex md:hidden items-center justify-center rounded-lg p-2 text-white/60 hover:text-white transition-colors"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="border-t border-white/[0.06] bg-[#0A0A0A]/95 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1 p-4">
                {NAV_ITEMS.map((item, i) => (
                  <motion.button
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors",
                      activeSection === item.href.slice(1)
                        ? "bg-indigo-500/10 text-indigo-400"
                        : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <div className="mt-2 pt-2 border-t border-white/[0.06]">
                  <a
                    href="mailto:chiragbotkawar123@gmail.com"
                    className="flex w-full items-center justify-center rounded-lg bg-indigo-500 py-3 text-sm font-medium text-white"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
