"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Calendar, Zap, TrendingUp, Layers, Cpu, Brain } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  calendar: <Calendar size={24} />,
  zap: <Zap size={24} />,
  "trending-up": <TrendingUp size={24} />,
  layers: <Layers size={24} />,
  cpu: <Cpu size={24} />,
  brain: <Brain size={24} />,
};

const glowColors = [
  "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
  "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
  "hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
  "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
  "hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]",
  "hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]",
];

const iconColors = [
  "text-blue-400 bg-blue-500/10",
  "text-purple-400 bg-purple-500/10",
  "text-cyan-400 bg-cyan-500/10",
  "text-green-400 bg-green-500/10",
  "text-orange-400 bg-orange-500/10",
  "text-pink-400 bg-pink-500/10",
];

const milestones = [
  {
    year: "2021",
    event: "Started as PHP Executive",
    desc: "Joined Augurs Technologies and built first production SaaS applications",
    color: "cyan",
  },
  {
    year: "2023",
    event: "Promoted to Senior Engineer",
    desc: "Led backend architecture for multiple SaaS platforms, scaled systems by 35%",
    color: "purple",
  },
  {
    year: "2024",
    event: "Promoted to Full Stack + AI",
    desc: "Integrated multi-LLM systems, architected multi-tenant Real Estate CRM",
    color: "blue",
  },
  {
    year: "2025",
    event: "Launched AI Kheti",
    desc: "Built full-stack AgriTech platform with OpenAI integration at aikheti.online",
    color: "green",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Achievements"
          title="Numbers That"
          titleHighlight="Matter"
          description="Measurable impact across every project and role."
        />

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-20">
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`glass-card rounded-2xl p-6 border border-white/8 text-center group transition-all duration-300 hover:-translate-y-1 ${glowColors[i]}`}
            >
              <div className={`w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center ${iconColors[i]}`}>
                {iconMap[a.icon]}
              </div>
              <div className="text-3xl font-extrabold gradient-text mb-1">
                <AnimatedCounter value={a.value} suffix={a.suffix} />
              </div>
              <div className="text-sm text-slate-500 font-medium">{a.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Career milestones */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white font-bold text-2xl mb-10"
          >
            Career <span className="gradient-text">Milestones</span>
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="glass-card rounded-2xl p-5 border border-white/8 hover:border-white/15 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`text-xs font-bold mb-3 ${
                  m.color === "blue" ? "text-blue-400" :
                  m.color === "purple" ? "text-purple-400" :
                  m.color === "cyan" ? "text-cyan-400" : "text-green-400"
                }`}>
                  {m.year}
                </div>
                <div className="text-white font-semibold text-sm mb-2">{m.event}</div>
                <p className="text-slate-500 text-xs leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
