"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, skillTags } from "@/lib/data";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

const categories = [
  { key: "backend", label: "Backend", color: "blue", emoji: "⚙️" },
  { key: "frontend", label: "Frontend", color: "purple", emoji: "🎨" },
  { key: "database", label: "Database", color: "cyan", emoji: "🗄️" },
  { key: "devops", label: "DevOps & Cloud", color: "green", emoji: "☁️" },
  { key: "ai", label: "AI & LLMs", color: "orange", emoji: "🧠" },
  { key: "integrations", label: "Integrations", color: "pink", emoji: "🔌" },
];

const colorMap: Record<string, { bar: string; text: string; bg: string }> = {
  blue: { bar: "from-blue-500 to-blue-400", text: "text-blue-400", bg: "bg-blue-500/10" },
  purple: { bar: "from-purple-500 to-purple-400", text: "text-purple-400", bg: "bg-purple-500/10" },
  cyan: { bar: "from-cyan-500 to-cyan-400", text: "text-cyan-400", bg: "bg-cyan-500/10" },
  green: { bar: "from-green-500 to-emerald-400", text: "text-green-400", bg: "bg-green-500/10" },
  orange: { bar: "from-orange-500 to-yellow-400", text: "text-orange-400", bg: "bg-orange-500/10" },
  pink: { bar: "from-pink-500 to-rose-400", text: "text-pink-400", bg: "bg-pink-500/10" },
};

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const c = colorMap[color] || colorMap.blue;

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className={cn("text-xs font-semibold", c.text)}>{level}%</span>
      </div>
      <div className="h-1.5 bg-white/6 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={cn("h-full rounded-full bg-gradient-to-r", c.bar)}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="absolute left-0 bottom-1/4 w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Technical Skills"
          title="Full Stack"
          titleHighlight="Expertise"
          description="From backend APIs to AI integrations — a complete engineering stack refined over 5+ years."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, ci) => {
            const catSkills = skills[cat.key as keyof typeof skills];
            const c = colorMap[cat.color];
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: ci * 0.1 }}
                className="glass-card rounded-2xl p-6 border border-white/8 hover:border-white/15 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-base", c.bg)}>
                    {cat.emoji}
                  </div>
                  <h3 className={cn("font-semibold text-sm", c.text)}>{cat.label}</h3>
                </div>
                <div className="space-y-4">
                  {catSkills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      color={cat.color}
                      delay={ci * 0.1 + si * 0.08}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* All tech tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 glass-card rounded-2xl p-8 border border-white/8"
        >
          <h3 className="text-center text-white font-semibold mb-6 text-sm uppercase tracking-widest text-slate-500">
            All Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {skillTags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.02 }}
                className="skill-pill px-3 py-1.5 rounded-xl text-xs text-slate-300 font-medium cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
