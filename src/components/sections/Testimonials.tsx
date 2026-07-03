"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";
import { Star, Quote, TrendingUp, Globe } from "lucide-react";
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

const iconMap: Record<string, React.ReactNode> = {
  "trending-up": <TrendingUp size={20} className="text-white" />,
  globe: <Globe size={20} className="text-white" />,
};

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Recognition"
          title="Clients &"
          titleHighlight="Achievements"
          description="A trusted client relationship, plus milestones from building production software for teams worldwide."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={cn(
                "glass-card rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 group",
                colorMap[t.color]
              )}
            >
              {t.type === "achievement" ? (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={cn(
                        "w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0",
                        avatarColorMap[t.color]
                      )}
                    >
                      {iconMap[t.icon ?? "trending-up"]}
                    </div>
                    <div>
                      <div className="text-white text-base font-bold leading-tight">{t.title}</div>
                      <div className="text-slate-500 text-xs mt-0.5">{t.company}</div>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{t.content}</p>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating ?? 5 }).map((_, j) => (
                        <Star key={j} size={13} className="text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <Quote size={20} className="text-slate-700 group-hover:text-slate-600 transition-colors" />
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 italic">"{t.content}"</p>
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold flex-shrink-0",
                        avatarColorMap[t.color]
                      )}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold">{t.name}</div>
                      <div className="text-slate-500 text-xs">{t.role}</div>
                      <div className="text-slate-600 text-xs">{t.company}</div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 grid sm:grid-cols-3 gap-4"
        >
          {[
            { value: "10+", label: "Products Shipped", sub: "Across 5 countries" },
            { value: "5+", label: "Years Experience", sub: "Full-stack + AI" },
            { value: "3×", label: "Promotions", sub: "In under 5 years" },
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
