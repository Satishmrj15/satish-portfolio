"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { personalInfo } from "@/lib/data";
import {
  MapPin, Mail, Globe, Clock, Layers, Brain, Zap, Shield
} from "lucide-react";

const highlights = [
  {
    icon: <Layers size={20} />,
    title: "SaaS Architecture",
    desc: "Multi-tenant SaaS systems across real estate, healthcare & agri-tech",
    color: "blue",
  },
  {
    icon: <Brain size={20} />,
    title: "AI Integration",
    desc: "Production integrations with OpenAI, Gemini & Claude for smart automation",
    color: "purple",
  },
  {
    icon: <Zap size={20} />,
    title: "Performance",
    desc: "Database optimization, indexing & caching improving API speed by 40%+",
    color: "cyan",
  },
  {
    icon: <Shield size={20} />,
    title: "Backend & APIs",
    desc: "Laravel & Node.js/Express — JWT, RBAC, WebSockets & secure REST API architectures",
    color: "green",
  },
];

const infoItems = [
  { icon: <MapPin size={14} />, label: "Location", value: personalInfo.location },
  { icon: <Globe size={14} />, label: "Open To", value: personalInfo.openTo },
  { icon: <Mail size={14} />, label: "Email", value: personalInfo.email },
  { icon: <Clock size={14} />, label: "Availability", value: personalInfo.availability },
];

const colorMap: Record<string, string> = {
  blue: "text-blue-400 bg-blue-500/10",
  purple: "text-purple-400 bg-purple-500/10",
  cyan: "text-cyan-400 bg-cyan-500/10",
  green: "text-green-400 bg-green-500/10",
};

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="About Me"
          title="Crafting"
          titleHighlight="Scalable Solutions"
          description="I'm a Senior Full Stack Engineer who blends deep backend expertise with modern AI capabilities to ship production-grade software that actually moves the needle."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left – Bio */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5 text-slate-400 text-base leading-relaxed"
            >
              <p>
                With <span className="text-white font-medium">5+ years</span> of hands-on engineering experience,
                I've designed and shipped production SaaS applications across
                <span className="text-blue-400 font-medium"> real estate, healthcare, agriculture, and e-commerce</span>.
                Every product I've built is in active use by real users.
              </p>
              <p>
                My core expertise spans two full-stack ecosystems —
                <span className="text-white font-medium"> Laravel & PHP</span> and
                <span className="text-white font-medium"> Node.js & Express</span> for robust backend systems,
                paired with <span className="text-white font-medium">React.js / Next.js / Vue.js</span> on the
                frontend. I architect multi-tenant SaaS platforms with database-per-tenant isolation,
                complex RBAC systems, real-time APIs, and Stripe-based billing.
              </p>
              <p>
                What sets me apart is my production experience integrating
                <span className="text-purple-400 font-medium"> OpenAI, Google Gemini, and Anthropic Claude</span> into
                live applications — not just prototypes. I've built AI agents, intelligent search,
                and content generation pipelines that run at scale.
              </p>
              <p>
                I've been promoted <span className="text-white font-medium">3 times</span> within the same company
                in under 5 years — from PHP Executive to Senior Engineer to Full Stack Developer — a testament
                to consistent delivery and technical growth.
              </p>
            </motion.div>

            {/* Info grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 grid grid-cols-2 gap-3"
            >
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/6"
                >
                  <span className="text-blue-400 mt-0.5">{item.icon}</span>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">{item.label}</div>
                    <div className="text-sm text-slate-200 mt-0.5 break-all">{item.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right – highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <GlassCard
                key={h.title}
                delay={i * 0.1}
                className="p-5"
                glowColor={h.color as "blue" | "purple" | "green" | "none"}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colorMap[h.color]}`}>
                  {h.icon}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{h.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{h.desc}</p>
              </GlassCard>
            ))}

            {/* Domain expertise */}
            <GlassCard delay={0.4} className="p-5 sm:col-span-2">
              <h3 className="text-white font-semibold text-sm mb-4">Domain Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {["Real Estate CRM", "Healthcare SaaS", "AgriTech Platform", "E-Commerce", "Multi-Tenant SaaS", "AI Automation", "Payment Gateways", "Search Engines"].map((domain) => (
                  <span
                    key={domain}
                    className="px-3 py-1.5 text-xs rounded-lg bg-white/4 border border-white/8 text-slate-300 hover:border-blue-500/30 hover:text-white transition-all"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
