"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/lib/data";
import { CheckCircle2, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const colorMap: Record<string, string> = {
  orange: "border-orange-500/20 hover:border-orange-500/40",
  cyan: "border-cyan-500/20 hover:border-cyan-500/40",
  blue: "border-blue-500/20 hover:border-blue-500/40",
  purple: "border-purple-500/20 hover:border-purple-500/40",
};

const CertLogo = ({ logo }: { logo: string }) => {
  if (logo === "anthropic") {
    return (
      <div className="w-12 h-12 rounded-2xl bg-[#D97757]/10 border border-[#D97757]/25 flex items-center justify-center flex-shrink-0">
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#D97757]">
          <path d="M17.304 8.234a6.143 6.143 0 0 0-4.567-4.583c-2.19-.547-4.382.24-5.74 1.87-.857-1.022-2.057-1.633-3.36-1.633-2.587 0-4.637 2.197-4.637 4.645 0 .688.146 1.342.408 1.934A6.143 6.143 0 0 0 0 14.235C0 17.365 2.636 20 5.765 20a5.74 5.74 0 0 0 3.485-1.185c1.03 1.057 2.47 1.714 4.055 1.714 2.587 0 4.637-2.197 4.637-4.645a4.65 4.65 0 0 0-.408-1.934A6.143 6.143 0 0 0 24 9.766c0-.546-.072-1.077-.208-1.587a6.143 6.143 0 0 0-6.488.055z" />
        </svg>
      </div>
    );
  }
  // Cisco
  return (
    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center flex-shrink-0">
      <ShieldCheck size={26} className="text-cyan-400" />
    </div>
  );
};

export function Certifications() {
  return (
    <section id="certifications" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          tag="Credentials"
          title="Certifications &"
          titleHighlight="Verified Skills"
          description="Industry-recognized certifications in AI engineering and cybersecurity — verifiable and up to date."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={cn(
                "glass-card rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 flex flex-col",
                colorMap[cert.color]
              )}
            >
              <div className="flex items-start gap-4 mb-5">
                <CertLogo logo={cert.logo} />
                <div className="min-w-0">
                  <h3 className="text-white font-bold text-lg leading-tight">{cert.name}</h3>
                  <div className="text-slate-400 text-sm mt-1">{cert.issuer}</div>
                  <div className="text-slate-600 text-xs mt-0.5">Issued {cert.date}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-6 flex-1">
                {cert.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 text-sm text-slate-400">
                    <CheckCircle2 size={13} className="text-cyan-400 flex-shrink-0" />
                    <span className="truncate">{skill}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors"
                  >
                    <ExternalLink size={14} />
                    Verify
                  </a>
                )}
                {cert.fileUrl && (
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors"
                  >
                    <FileText size={14} />
                    View Certificate
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
