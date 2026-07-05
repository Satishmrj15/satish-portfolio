"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code, Mail, Download,
  ExternalLink, X, Command, Link2
} from "lucide-react";
import { personalInfo, navLinks } from "@/lib/data";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  action: () => void;
  category: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  const commands: CommandItem[] = [
    ...navLinks.map((link) => ({
      id: `nav-${link.label}`,
      label: `Go to ${link.label}`,
      icon: <Code size={16} />,
      category: "Navigation",
      action: () => {
        document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    })),
    {
      id: "download-resume",
      label: "Download Resume",
      description: "Download Satish's resume PDF",
      icon: <Download size={16} />,
      category: "Actions",
      action: () => {
        window.open(personalInfo.resumeUrl, "_blank");
        onClose();
      },
    },
    {
      id: "email",
      label: "Send Email",
      description: personalInfo.email,
      icon: <Mail size={16} />,
      category: "Contact",
      action: () => {
        window.open(`mailto:${personalInfo.email}`);
        onClose();
      },
    },
    {
      id: "linkedin",
      label: "Open LinkedIn",
      description: "View LinkedIn profile",
      icon: <Link2 size={16} />,
      category: "Contact",
      action: () => {
        window.open(personalInfo.linkedin, "_blank");
        onClose();
      },
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      description: "Chat on WhatsApp",
      icon: <ExternalLink size={16} />,
      category: "Contact",
      action: () => {
        window.open(personalInfo.whatsapp, "_blank");
        onClose();
      },
    },
  ];

  const filtered = query
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.description?.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-lg z-[9999]"
          >
            <div className="glass-card rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
                <Command size={16} className="text-slate-500" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-slate-500"
                />
                <button
                  onClick={onClose}
                  className="text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <div className="px-3 py-1.5 text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
                      {category}
                    </div>
                    {items.map((item) => (
                      <button
                        key={item.id}
                        onClick={item.action}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-white/5 transition-colors group"
                      >
                        <span className="text-slate-500 group-hover:text-blue-400 transition-colors">
                          {item.icon}
                        </span>
                        <div>
                          <div className="text-sm text-slate-200 group-hover:text-white transition-colors">
                            {item.label}
                          </div>
                          {item.description && (
                            <div className="text-xs text-slate-500">{item.description}</div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="py-8 text-center text-slate-500 text-sm">
                    No results for "{query}"
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-white/8 px-4 py-2 flex items-center gap-4 text-[11px] text-slate-500">
                <span><kbd className="px-1.5 py-0.5 bg-white/8 rounded text-xs">↵</kbd> select</span>
                <span><kbd className="px-1.5 py-0.5 bg-white/8 rounded text-xs">esc</kbd> close</span>
                <span><kbd className="px-1.5 py-0.5 bg-white/8 rounded text-xs">⌘K</kbd> open</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
