"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  blue: "border-blue-500/20 hover:border-blue-500/40",
  green: "border-green-500/20 hover:border-green-500/40",
  purple: "border-purple-500/20 hover:border-purple-500/40",
};

const avatarColorMap: Record<string, string> = {
  blue: "from-blue-500 to-cyan-500",
  green: "from-green-500 to-emerald-500",
  purple: "from-purple-500 to-pink-500",
};

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Testimonials"
          title="What Clients"
          titleHighlight="Say"
          description="Feedback from product owners and engineering leads I've worked with."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={cn(
                "glass-card rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 group",
                colorMap[t.color]
              )}
            >
              {/* Quote icon */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={13} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <Quote size={20} className="text-slate-700 group-hover:text-slate-600 transition-colors" />
              </div>

              {/* Content */}
              <p className="text-slate-400 text-sm leading-relaxed mb-6 italic">
                "{t.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold flex-shrink-0",
                  avatarColorMap[t.color]
                )}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                  <div className="text-slate-600 text-xs">{t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid sm:grid-cols-3 gap-4"
        >
          {[
            { value: "100%", label: "Client Satisfaction", sub: "Across all projects" },
            { value: "5+", label: "Long-term Engagements", sub: "Multi-year client relationships" },
            { value: "0", label: "Project Failures", sub: "All delivered on time" },
          ].map((item) => (
            <div key={item.label} className="text-center p-5 glass-card rounded-2xl border border-white/8">
              <div className="text-2xl font-extrabold gradient-text mb-1">{item.value}</div>
              <div className="text-white text-sm font-medium">{item.label}</div>
              <div className="text-slate-500 text-xs mt-0.5">{item.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
