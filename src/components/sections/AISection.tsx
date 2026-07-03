"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { aiIntegrations } from "@/lib/data";
import { CheckCircle2, Cpu, Sparkles } from "lucide-react";

const AILogo = ({ name }: { name: string }) => {
  if (name === "OpenAI") {
    return (
      <div className="w-12 h-12 rounded-2xl bg-[#10a37f]/15 border border-[#10a37f]/25 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#10a37f]">
          <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.677l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.843-3.367L15.115 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
        </svg>
      </div>
    );
  }
  if (name === "Google Gemini") {
    return (
      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-7 h-7">
          <defs>
            <linearGradient id="gem-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#9B72CB" />
            </linearGradient>
          </defs>
          <path fill="url(#gem-grad)" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13v6l5 3-1 1.73-6-3.5V7z" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-2xl bg-[#D97757]/10 border border-[#D97757]/25 flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#D97757]">
        <path d="M17.304 8.234a6.143 6.143 0 0 0-4.567-4.583c-2.19-.547-4.382.24-5.74 1.87-.857-1.022-2.057-1.633-3.36-1.633-2.587 0-4.637 2.197-4.637 4.645 0 .688.146 1.342.408 1.934A6.143 6.143 0 0 0 0 14.235C0 17.365 2.636 20 5.765 20a5.74 5.74 0 0 0 3.485-1.185c1.03 1.057 2.47 1.714 4.055 1.714 2.587 0 4.637-2.197 4.637-4.645a4.65 4.65 0 0 0-.408-1.934A6.143 6.143 0 0 0 24 9.766c0-.546-.072-1.077-.208-1.587a6.143 6.143 0 0 0-6.488.055z" />
      </svg>
    </div>
  );
};

export function AISection() {
  return (
    <section id="ai" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/6 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="AI Engineering"
          title="Multi-LLM"
          titleHighlight="AI Integrations"
          description="Not just API calls — production AI systems with dynamic provider switching, prompt engineering, and intelligent agent workflows."
        />

        {/* AI Provider cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {aiIntegrations.map((ai, i) => (
            <GlassCard key={ai.name} delay={i * 0.15} className="p-6 group">
              <div className="flex items-start justify-between mb-5">
                <AILogo name={ai.name} />
                <span className="badge-green inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  {ai.badge}
                </span>
              </div>

              <h3 className="text-white font-bold text-lg mb-2">{ai.name}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{ai.description}</p>

              <div className="space-y-2">
                {ai.useCases.map((uc) => (
                  <div key={uc} className="flex items-center gap-2 text-sm text-slate-400">
                    <CheckCircle2 size={13} className="text-blue-400 flex-shrink-0" />
                    {uc}
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Architecture diagram */}
        <GlassCard animate className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center">
              <Cpu size={20} className="text-purple-400" />
            </div>
            <div>
              <h3 className="text-white font-bold">Dynamic Multi-LLM Architecture</h3>
              <p className="text-slate-500 text-sm">Provider switching, fallback logic, and unified prompt layer</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              {
                label: "Input Layer",
                items: ["User Query", "Context Injection", "System Prompt"],
                color: "blue",
              },
              {
                label: "AI Router",
                items: ["Provider Selection", "Load Balancing", "Fallback Logic"],
                color: "purple",
              },
              {
                label: "Output Layer",
                items: ["Response Processing", "Structured Output", "Cache + Storage"],
                color: "cyan",
              },
            ].map((layer, i) => (
              <div key={layer.label} className="relative">
                <div className={`text-xs font-semibold mb-3 ${
                  layer.color === "blue" ? "text-blue-400" :
                  layer.color === "purple" ? "text-purple-400" : "text-cyan-400"
                }`}>
                  {layer.label}
                </div>
                <div className="space-y-2">
                  {layer.items.map((item) => (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded-xl text-xs text-slate-300 border ${
                        layer.color === "blue" ? "bg-blue-500/8 border-blue-500/15" :
                        layer.color === "purple" ? "bg-purple-500/8 border-purple-500/15" :
                        "bg-cyan-500/8 border-cyan-500/15"
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                {i < 2 && (
                  <div className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 text-slate-600">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            {[
              { icon: <Sparkles size={14} />, label: "GPT-4 Chat Agent", sub: "AI Kheti — OpenAI" },
              { icon: <Sparkles size={14} />, label: "Property Desc Gen", sub: "Real Estate CRM — 3 LLMs" },
              { icon: <Sparkles size={14} />, label: "CRM Automation", sub: "Workflow Intelligence" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/6">
                <span className="text-purple-400">{item.icon}</span>
                <div>
                  <div className="text-sm text-white font-medium">{item.label}</div>
                  <div className="text-xs text-slate-500">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
