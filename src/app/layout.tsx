import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
    default: "Satish Chaudhary — AI Full Stack Engineer",
    template: "%s | Satish Chaudhary",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#070d1a" />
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
