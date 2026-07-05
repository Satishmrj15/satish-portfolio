"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";
import { TrendingUp, MapPin, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const colorConfig: Record<string, { dot: string; badge: string; border: string; text: string }> = {
  blue: {
    dot: "bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]",
    badge: "badge-blue",
    border: "border-blue-500/30",
    text: "text-blue-400",
  },
  purple: {
    dot: "bg-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]",
    badge: "badge-purple",
    border: "border-purple-500/30",
    text: "text-purple-400",
  },
  cyan: {
    dot: "bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.6)]",
    badge: "badge-cyan",
    border: "border-cyan-500/30",
    text: "text-cyan-400",
  },
};

export function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Career Journey"
          title="Work"
          titleHighlight="Experience"
          description="5+ years building production software for clients across France, Italy, Canada & the UK. Promoted 3 times — PHP Executive → Senior Engineer → Full Stack Developer."
        />

        {/* Promotion banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 p-5 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
              <TrendingUp size={18} className="text-white" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">3× Internal Promotions in 5 Years</p>
              <p className="text-slate-400 text-xs mt-0.5">
                PHP Executive → Senior Software Engineer → Full Stack Developer
              </p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/8 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 mr-1">Global clients:</span>
            {[
              { code: "FR", name: "France" },
              { code: "IT", name: "Italy" },
              { code: "CA", name: "Canada" },
              { code: "GB", name: "United Kingdom" },
              { code: "IN", name: "India" },
            ].map((c) => (
              <span key={c.code} className="chip text-xs gap-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://flagcdn.com/24x18/${c.code.toLowerCase()}.png`}
                  srcSet={`https://flagcdn.com/48x36/${c.code.toLowerCase()}.png 2x`}
                  width={16}
                  height={12}
                  alt={c.name}
                  className="rounded-[2px] border border-white/10"
                  loading="lazy"
                />
                {c.name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-connector hidden sm:block" />

          <div className="space-y-8">
            {experience.map((exp, i) => {
              const colors = colorConfig[exp.color] || colorConfig.blue;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className={cn(
                    "absolute left-4 top-6 w-4 h-4 rounded-full border-2 border-[#070d1a] hidden sm:block",
                    colors.dot
                  )} />

                  {/* Card */}
                  <div className={cn(
                    "glass-card rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1",
                    colors.border
                  )}>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                          {exp.promotion && (
                            <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium", colors.badge)}>
                              <TrendingUp size={10} />
                              Promoted
                            </span>
                          )}
                          {exp.type === "Current" && (
                            <span className="badge-green inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-slate-300 text-sm font-medium">{exp.company}</div>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-1 flex-shrink-0">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Calendar size={12} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin size={12} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <ChevronRight size={14} className={cn("mt-0.5 flex-shrink-0", colors.text)} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
