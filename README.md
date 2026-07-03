# Satish Chaudhary — Developer Portfolio

A world-class, premium developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Geist (Vercel)

## Features

- Custom animated cursor with glow ring
- Particle background (canvas)
- Typing animation (multi-word)
- Floating glassmorphism navbar + active section detection
- Command palette (Ctrl+K / Cmd+K)
- Project filtering by category
- Animated skill progress bars (IntersectionObserver)
- Animated number counters
- Timeline experience section with promotions highlighted
- AI integration showcase (OpenAI, Gemini, Claude)
- Testimonials section
- Contact section with copy-email
- SEO: metadata, OpenGraph, Twitter card, JSON-LD, sitemap, robots
- Fully responsive (mobile-first)

## Project Structure

```
src/
  app/
    layout.tsx         - Root layout + SEO metadata
    page.tsx           - Main page composition
    globals.css        - Global styles, CSS variables, animations
    sitemap.ts
    robots.ts
  components/
    layout/
      Navbar.tsx
      Footer.tsx
      CustomCursor.tsx
      ParticleBackground.tsx
      CommandPalette.tsx
    sections/
      Hero.tsx
      About.tsx
      Experience.tsx
      Projects.tsx
      AISection.tsx
      Skills.tsx
      Achievements.tsx
      Testimonials.tsx
      Contact.tsx
    ui/
      SectionHeading.tsx
      GlassCard.tsx
      Badge.tsx
      AnimatedCounter.tsx
      TypingAnimation.tsx
  lib/
    data.ts            - All portfolio content
    utils.ts
public/
  resume/
    Satish_Kumar_Laravel_FullStack.pdf
```

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deployment (Vercel)

1. Push to GitHub
2. Import project on vercel.com
3. Deploy — zero config needed for Next.js

## Customization

All content is in `src/lib/data.ts`. Update personalInfo, skills, experience, projects, etc.

## Resume

Replace `public/resume/Satish_Kumar_Laravel_FullStack.pdf` with your actual PDF.

## OG Image

Add `public/og-image.png` (1200x630px) for social preview cards.
