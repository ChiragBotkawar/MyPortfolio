"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Briefcase,
  Code2,
  Zap,
  Mail,
  Github,
  Linkedin,
  ArrowRight,
  X,
} from "lucide-react";
import { COMMAND_ITEMS } from "@/constants/data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  User,
  Briefcase,
  Code2,
  Zap,
  Mail,
  Github,
  Linkedin,
};

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
    }
  }, [open]);

  const filteredGroups = COMMAND_ITEMS.map((group) => ({
    ...group,
    items: group.items.filter((item) =>
      item.label.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((group) => group.items.length > 0);

  const handleSelect = (value: string, external?: boolean) => {
    if (external) {
      window.open(value, "_blank", "noopener,noreferrer");
    } else {
      const el = document.querySelector(value);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="fixed left-1/2 top-1/2 z-[201] w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0f0f13]/95 shadow-2xl backdrop-blur-xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-4">
              <Search className="h-4 w-4 shrink-0 text-white/30" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none"
              />
              <button
                onClick={onClose}
                className="flex h-6 w-6 items-center justify-center rounded border border-white/[0.1] text-white/30 hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filteredGroups.length === 0 ? (
                <div className="py-8 text-center text-sm text-white/30">
                  No results found
                </div>
              ) : (
                filteredGroups.map((group) => (
                  <div key={group.group} className="mb-2">
                    <p className="mb-1 px-2 py-1 text-xs font-medium uppercase tracking-wider text-white/25">
                      {group.group}
                    </p>
                    {group.items.map((item) => {
                      const Icon = iconMap[item.icon] || ArrowRight;
                      return (
                        <button
                          key={item.value}
                          onClick={() => handleSelect(item.value, (item as { external?: boolean }).external)}
                          className={cn(
                            "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5",
                            "text-sm text-white/60 transition-all duration-150",
                            "hover:bg-indigo-500/10 hover:text-white"
                          )}
                        >
                          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/[0.05] group-hover:bg-indigo-500/20 transition-colors">
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                          <span className="flex-1 text-left">{item.label}</span>
                          {(item as { external?: boolean }).external && (
                            <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity -rotate-45" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-white/[0.06] px-4 py-3 flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-white/20">
                <kbd className="rounded border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 font-mono">↑↓</kbd>
                <span>navigate</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/20">
                <kbd className="rounded border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 font-mono">↵</kbd>
                <span>select</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/20">
                <kbd className="rounded border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 font-mono">esc</kbd>
                <span>close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
