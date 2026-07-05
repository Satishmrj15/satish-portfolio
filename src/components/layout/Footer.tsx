"use client";

import { useState } from "react";
import { personalInfo, navLinks } from "@/lib/data";
import { Mail, Link2, ExternalLink, Heart } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.92 1.23 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

export function Footer() {
  const [logoImgError, setLogoImgError] = useState(false);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/6">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                {logoImgError ? (
                  <span>S</span>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/profile.jpg"
                    alt="Satish Chaudhary"
                    className="w-full h-full object-cover"
                    onError={() => setLogoImgError(true)}
                  />
                )}
              </div>
              <span className="text-white font-semibold">Satish Chaudhary</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              AI Full Stack Engineer building scalable SaaS products with Laravel, Node.js, React, and multi-LLM integrations.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-8 h-8 glass-card rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-400 transition-colors border border-white/8"
              >
                <Mail size={14} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 glass-card rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-400 transition-colors border border-white/8"
              >
                <Link2 size={14} />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-8 h-8 glass-card rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-colors border border-white/8"
              >
                <GithubIcon size={14} />
              </a>
              <a
                href={personalInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 glass-card rounded-lg flex items-center justify-center text-slate-500 hover:text-green-400 transition-colors border border-white/8"
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Navigation</h4>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="block text-sm text-slate-500 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-slate-500">
              <div>{personalInfo.email}</div>
              <div>{personalInfo.phone}</div>
              <div>{personalInfo.location}</div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400">Open to Work — On-site · Hybrid · Remote</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <span>© {new Date().getFullYear()} Satish Chaudhary. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Built with <Heart size={10} className="text-red-500 fill-red-500" /> using Next.js, TypeScript & Framer Motion
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span>Open to opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
