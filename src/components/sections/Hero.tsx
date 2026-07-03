"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { TypingAnimation } from "@/components/ui/TypingAnimation";
import { ParticleBackground } from "@/components/layout/ParticleBackground";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "10+", label: "Products Shipped" },
  { value: "3", label: "AI Providers" },
  { value: "40%", label: "API Speed Boost" },
];

export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-24">
      {/* Layered background */}
      <div className="absolute inset-0 grid-pattern opacity-50 hero-fade" />
      <ParticleBackground />
      <div className="aurora top-[-10rem] left-[-6rem] w-[40rem] h-[40rem] bg-[radial-gradient(circle,rgba(79,140,255,0.35),transparent_60%)]" />
      <div
        className="aurora bottom-[-14rem] right-[-8rem] w-[44rem] h-[44rem] bg-[radial-gradient(circle,rgba(155,107,255,0.3),transparent_60%)]"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="aurora top-[20%] right-[15%] w-[26rem] h-[26rem] bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_60%)]"
        style={{ animationDelay: "-14s" }}
      />

      <div className="container-x relative z-10">
        <div className="max-w-3xl">
          {/* AI status chip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <span className="ai-chip">
              <Sparkles size={13} className="text-cyan-300" />
              <span className="gradient-text font-semibold">AI-Powered Full Stack</span>
            </span>
            <span className="inline-flex items-center gap-2 text-xs text-slate-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-emerald-300 font-medium">Open to work anywhere</span>
              <span className="text-slate-600">·</span>
              On-site · Hybrid · Remote · Relocation
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02] mb-4 text-white"
          >
            {personalInfo.name.split(" ")[0]}{" "}
            <span className="gradient-text-animated">{personalInfo.name.split(" ")[1]}</span>
          </motion.h1>

          {/* Title + typing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mb-7"
          >
            <p className="text-2xl sm:text-3xl font-bold text-white mb-2.5">
              {personalInfo.title}
            </p>
            <div className="text-lg sm:text-xl text-slate-300 font-medium flex flex-wrap items-baseline gap-x-2">
              <span>Building</span>
              <TypingAnimation
                words={[
                  "AI-powered products",
                  "scalable Laravel & Node APIs",
                  "real estate CRM platforms",
                  "AI voice & agent systems",
                  "production-grade web apps",
                ]}
                className="gradient-text font-bold"
              />
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="max-w-2xl text-slate-400 text-base sm:text-lg leading-relaxed mb-10"
          >
            Senior Full Stack Engineer with{" "}
            <span className="text-blue-400 font-semibold">5+ years</span>{" "}
            building production apps across real estate, healthcare &amp; agri-tech.
            Specialized in{" "}
            <span className="text-violet-400 font-semibold">Laravel, Node.js &amp; React</span>{" "}
            with multi-LLM integrations across{" "}
            <span className="text-cyan-400 font-semibold">OpenAI, Gemini &amp; Claude</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="flex flex-wrap items-center gap-3.5 mb-14"
          >
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Download size={16} /> Download Resume
            </a>
            <a href={`mailto:${personalInfo.email}`} className="btn btn-ghost">
              <Mail size={16} className="text-blue-400" /> Hire Me
            </a>
            <button onClick={() => scrollTo("projects")} className="btn btn-link group">
              View Projects
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="flex flex-wrap gap-x-10 gap-y-6 border-t border-white/8 pt-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold gradient-text">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1.5 font-medium tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative circle accent — desktop only, right side */}
      <div className="hidden lg:block absolute top-[16%] right-[8%] w-[22rem] h-[22rem] pointer-events-none">
        {/* Soft glow */}
        <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(79,140,255,0.12),transparent_70%)] blur-2xl" />
        {/* Outer ring — theme aware */}
        <div className="absolute inset-0 rounded-full border border-slate-400/15" />
        {/* Inner ring */}
        <div className="absolute inset-[3.5rem] rounded-full border border-slate-400/10" />
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-slate-600 tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-blue-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
