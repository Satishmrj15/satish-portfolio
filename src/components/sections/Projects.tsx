"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";
import { ExternalLink, CheckCircle2, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "CRM / Real Estate",
  "HRMS / SaaS",
  "E-Commerce",
  "AI / AgriTech",
  "Healthcare / SaaS",
  "Marketplace",
  "API / Backend",
];

const colorConfig: Record<string, { gradient: string; glow: string; badge: string }> = {
  green: {
    gradient: "from-green-500/10 to-emerald-500/5",
    glow: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(34,197,94,0.1)]",
    badge: "badge-green",
  },
  blue: {
    gradient: "from-blue-500/10 to-blue-600/5",
    glow: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.1)]",
    badge: "badge-blue",
  },
  purple: {
    gradient: "from-purple-500/10 to-purple-600/5",
    glow: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(139,92,246,0.1)]",
    badge: "badge-purple",
  },
  cyan: {
    gradient: "from-cyan-500/10 to-cyan-600/5",
    glow: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(34,211,238,0.1)]",
    badge: "badge-cyan",
  },
  amber: {
    gradient: "from-amber-500/10 to-orange-500/5",
    glow: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(251,191,36,0.1)]",
    badge: "badge-amber",
  },
  orange: {
    gradient: "from-orange-500/10 to-orange-600/5",
    glow: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(251,146,60,0.1)]",
    badge: "bg-orange-500/10 text-orange-300 border border-orange-500/20",
  },
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Portfolio"
          title="Featured"
          titleHighlight="Projects"
          description="Production-grade applications serving real users across multiple industries."
        />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 text-sm rounded-xl transition-all duration-200 font-medium",
                activeCategory === cat
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "glass-card text-slate-400 hover:text-white border border-white/8 hover:border-white/15"
              )}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => {
              const colors = colorConfig[project.color] || colorConfig.blue;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={cn(
                    "glass-card rounded-2xl overflow-hidden border border-white/8 transition-all duration-300 group",
                    "-translate-y-0 hover:-translate-y-1.5",
                    colors.glow
                  )}
                >
                  {/* Header gradient */}
                  <div className={cn("h-1.5 bg-gradient-to-r", project.color === "green" ? "from-green-500 to-emerald-400" : project.color === "blue" ? "from-blue-500 to-cyan-400" : project.color === "purple" ? "from-purple-500 to-pink-400" : project.color === "cyan" ? "from-cyan-500 to-teal-400" : project.color === "amber" ? "from-amber-500 to-orange-400" : "from-orange-500 to-yellow-400")} />

                  <div className="p-6">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="text-white font-bold text-xl">{project.title}</h3>
                          {project.featured && (
                            <span className="badge-blue inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500">{project.subtitle}</p>
                        {project.client && (
                          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                            {project.countryCode && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={`https://flagcdn.com/24x18/${project.countryCode.toLowerCase()}.png`}
                                srcSet={`https://flagcdn.com/48x36/${project.countryCode.toLowerCase()}.png 2x`}
                                width={16}
                                height={12}
                                alt={project.countryCode}
                                className="rounded-[2px] border border-white/10"
                                loading="lazy"
                              />
                            )}
                            <span>{project.country ? `${project.client} · ${project.country}` : project.client}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={cn(
                          "inline-flex items-center whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-semibold",
                          project.status === "Live" ? "badge-green" : "badge-blue"
                        )}>
                          {project.status === "Live" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 mr-1 animate-pulse" />}
                          {project.status}
                        </span>
                        {project.liveUrl !== "#" && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 glass-card rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-colors"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      {project.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className={cn("rounded-xl p-3 text-center bg-gradient-to-br", colors.gradient, "border border-white/5")}
                        >
                          <div className="text-white font-bold text-sm">{stat.value}</div>
                          <div className="text-slate-500 text-[10px] mt-0.5">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <div className="mb-5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                        <BarChart3 size={12} />
                        Key Features
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {project.features.slice(0, 6).map((f) => (
                          <div key={f} className="flex items-center gap-1.5 text-xs text-slate-400">
                            <CheckCircle2 size={11} className="text-blue-400/70 flex-shrink-0" />
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 text-[10px] rounded-lg bg-white/4 border border-white/8 text-slate-400 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
