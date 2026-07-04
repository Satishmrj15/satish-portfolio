import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://satishchaudhary.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Satish Chaudhary | AI Full Stack Engineer",
    template: "%s | Satish Chaudhary",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon.png",
  },
  description:
    "Senior Full Stack Engineer with 5+ years building production web apps in real estate, healthcare & agri-tech. Expert in Laravel, Node.js, React, and AI integrations (OpenAI, Gemini, Claude). Open to on-site, hybrid & remote roles.",
  keywords: [
    "Satish Chaudhary",
    "Full Stack Developer",
    "Laravel Developer",
    "AI Engineer",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "SaaS Developer",
    "OpenAI Integration",
    "Claude API",
    "Remote Developer India",
    "PHP Developer",
    "Lucknow Developer",
  ],
  authors: [{ name: "Satish Chaudhary", url: siteUrl }],
  creator: "Satish Chaudhary",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Satish Chaudhary — AI Full Stack Engineer",
    description:
      "Senior Full Stack Engineer building AI-powered SaaS products with Laravel, Node.js, React & multi-LLM integrations.",
    siteName: "Satish Chaudhary Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Satish Chaudhary — AI Full Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satish Chaudhary — AI Full Stack Engineer",
    description:
      "Senior Full Stack Engineer building AI-powered SaaS products with Laravel, Node.js, React & multi-LLM integrations.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#070d1a" />
        {/* Light-mode overrides injected raw so they bypass Tailwind/PostCSS
            tree-shaking of escaped utility selectors. */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
html.light body { background: #f6f8fc; color: #0b1120; }
html.light .text-white { color: #0b1120 !important; }
html.light .text-slate-200 { color: #1e293b !important; }
html.light .text-slate-300 { color: #334155 !important; }
html.light .text-slate-400 { color: #475569 !important; }
html.light .text-slate-500 { color: #64748b !important; }
html.light .text-slate-600 { color: #8a97a8 !important; }
html.light .bg-\\[\\#070d1a\\] { background-color: #f6f8fc !important; }
html.light .bg-\\[\\#060a14\\] { background-color: #f6f8fc !important; }
html.light [class*="border-white/"] { border-color: rgba(2,6,23,0.1) !important; }
html.light [class*="bg-white/"] { background-color: rgba(2,6,23,0.04) !important; }
html.light .glass, html.light .glass-nav { background: rgba(255,255,255,0.78) !important; border-color: rgba(2,6,23,0.08) !important; }
html.light .ai-chip { color: #334155 !important; background: rgba(255,255,255,0.85) !important; }
html.light .chip, html.light .skill-pill { color: #334155 !important; }
html.light .btn-ghost { color: #0b1120 !important; }
html.light .section-tag, html.light .eyebrow { color: #2563eb !important; }
html.light ::-webkit-scrollbar-track { background: #e6ebf3 !important; }
`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Satish Chaudhary",
              jobTitle: "AI Full Stack Engineer",
              url: siteUrl,
              email: "satishmrj15@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lucknow",
                addressCountry: "IN",
              },
              sameAs: ["https://linkedin.com/in/satish-chaudhary-4114671aa"],
              knowsAbout: [
                "Laravel",
                "PHP",
                "Node.js",
                "React.js",
                "Next.js",
                "OpenAI API",
                "Claude API",
                "Multi-tenant SaaS",
                "REST APIs",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
