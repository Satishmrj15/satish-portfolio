"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { personalInfo } from "@/lib/data";
import { Mail, Link2, MessageCircle, MapPin, Clock, Globe, ArrowRight, Copy, CheckCheck } from "lucide-react";
import { useState } from "react";

const contactMethods = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "blue",
    cta: "Send Email",
  },
  {
    icon: <Link2 size={20} />,
    label: "LinkedIn",
    value: "satish-chaudhary-4114671aa",
    href: personalInfo.linkedin,
    color: "blue",
    cta: "Connect",
  },
  {
    icon: <MessageCircle size={20} />,
    label: "WhatsApp",
    value: personalInfo.phone,
    href: personalInfo.whatsapp,
    color: "green",
    cta: "Chat Now",
  },
];

const statusItems = [
  { icon: <Clock size={14} />, label: "Availability", value: personalInfo.availability },
  { icon: <Clock size={14} />, label: "Notice Period", value: personalInfo.noticePeriod },
  { icon: <Globe size={14} />, label: "Work Type", value: personalInfo.openTo },
  { icon: <MapPin size={14} />, label: "Location", value: personalInfo.location },
];

const colorConfig: Record<string, string> = {
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  green: "text-green-400 bg-green-500/10 border-green-500/20",
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/6 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Get In Touch"
          title="Let's Build"
          titleHighlight="Something Great"
          description="Open to remote opportunities worldwide. Let's discuss your project or role."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left – Status + intro */}
          <div>
            <GlassCard className="p-6 mb-6" animate>
              <div className="flex items-center gap-3 mb-5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
                </span>
                <span className="text-green-400 font-semibold text-sm">Available for Work</span>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                I'm actively looking for remote full-time or contract roles as a
                <span className="text-white font-medium"> Senior Full Stack Engineer</span> or
                <span className="text-white font-medium"> AI Engineer</span>. I bring production-grade
                expertise in Laravel, Node.js, React, and multi-LLM AI systems.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {statusItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-2 p-3 rounded-xl bg-white/3 border border-white/6">
                    <span className="text-blue-400 mt-0.5">{item.icon}</span>
                    <div>
                      <div className="text-xs text-slate-500">{item.label}</div>
                      <div className="text-xs text-white font-medium mt-0.5">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Email copy */}
            <GlassCard className="p-5" animate delay={0.15}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500 mb-1">Email</div>
                  <div className="text-sm text-white font-medium">{personalInfo.email}</div>
                </div>
                <button
                  onClick={copyEmail}
                  className="flex items-center gap-2 px-3 py-2 glass-card rounded-xl text-xs text-slate-400 hover:text-white border border-white/8 hover:border-white/20 transition-all"
                >
                  {copied ? <CheckCheck size={13} className="text-green-400" /> : <Copy size={13} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Right – Contact methods */}
          <div className="space-y-4">
            {contactMethods.map((method, i) => {
              const cc = colorConfig[method.color];
              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-5 glass-card rounded-2xl border border-white/8 hover:border-white/20 transition-all duration-300 group block"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0 ${cc}`}>
                    {method.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-500 mb-0.5">{method.label}</div>
                    <div className="text-sm text-white font-medium truncate">{method.value}</div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 group-hover:text-blue-400 transition-colors flex-shrink-0">
                    {method.cta}
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
              );
            })}

            {/* Response time */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/8 to-purple-500/8 border border-blue-500/15 text-center"
            >
              <p className="text-slate-400 text-sm">
                Typical response time: <span className="text-white font-semibold">within 24 hours</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
