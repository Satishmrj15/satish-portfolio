# Satish Chaudhary — Developer Portfolio

A modern, animated developer portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion** — featuring light/dark mode, an AI-themed hero, and real client projects.

🔗 **Live:** [satish-portfolio-lilac.vercel.app](https://satish-portfolio-lilac.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-black?logo=framer)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ Features

- 🌗 **Light / Dark mode** toggle (next-themes)
- 🎨 AI-themed hero with aurora glows & subtle motion
- ⌨️ **Command palette** (`Ctrl/Cmd + K`) for quick navigation
- 🧭 Glassmorphism navbar with active-section detection
- 🗂️ Project filtering by category
- 📊 Animated skill bars & number counters (IntersectionObserver)
- 🕒 Timeline experience section with promotions highlighted
- 🤖 AI integrations showcase (OpenAI · Gemini · Claude)
- 🌍 Global clients & achievements section
- 🔍 Full SEO: metadata, OpenGraph, Twitter card, JSON-LD, sitemap & robots
- 📱 Fully responsive (mobile-first)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@theme`) |
| Animations | Framer Motion |
| Theme | next-themes |
| Icons | Lucide React |
| Font | Geist (Vercel) |
| Deploy | Vercel |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view it.

---

## 📁 Project Structure

```
src/
├── app/                 # Layout, page, global CSS, SEO (sitemap, robots)
├── components/
│   ├── layout/          # Navbar, Footer, ThemeToggle, CommandPalette, cursor
│   ├── sections/        # Hero, About, Experience, Projects, AI, Skills, etc.
│   ├── providers/       # ThemeProvider
│   └── ui/              # Reusable UI (SectionHeading, GlassCard, etc.)
└── lib/                 # data.ts (all content) + utils.ts
```

All portfolio content lives in **`src/lib/data.ts`** — update `personalInfo`, `skills`, `experience`, `projects`, etc.

---

## 📬 Contact

- **Portfolio:** [satish-portfolio-lilac.vercel.app](https://satish-portfolio-lilac.vercel.app)
- **LinkedIn:** [satish-chaudhary](https://linkedin.com/in/satish-chaudhary-4114671aa)
- **Email:** satishmrj15@gmail.com

---

## 📄 License

MIT © Satish Chaudhary
