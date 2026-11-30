# 🚀 Krishan Gupta — Developer Portfolio

[![React 19](https://img.shields.io/badge/React-19-blue?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Lenis](https://img.shields.io/badge/Scroll-Lenis-ff7a1a)](https://lenis.darkroom.engineering/)
[![Vercel Analytics](https://img.shields.io/badge/Vercel-Analytics-000000?logo=vercel&logoColor=white)](https://vercel.com/analytics)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, high-performance developer portfolio showcasing practical tools, AI/ML research prototypes, patent & technology transfer milestones, certifications, and live engineering activity. Designed with custom Canvas effects, smooth Lenis scrolling, fluid page transitions, and responsive HUD-inspired aesthetics.

🌐 **Live Demo:** [krishan-gupta.vercel.app](https://krishan-gupta.vercel.app)

---

## ✨ Features

- **Interactive Canvas & Smooth Scrolling:** Custom Canvas horizon bloom, meteor rain effects, `STRETCH ME` physics scroll-to-top button, and damped **Lenis** smooth scrolling.
- **Unified Engineering Activity Heatmap:** Live-synced **GitHub + LeetCode** 52-week contribution heatmap with `localStorage` caching, offline snapshot fallback, and a serverless `/api/leetcode` proxy.
- **Dynamic Project Showcase:** Filterable projects catalog (`/projects`) with grid/list views, instant URL-synced search/filters, and dedicated project detail views (`/projects/:slug`).
- **Multi-Track Resume (`/resume`):** Specialized interactive views for **Developer**, **AI/ML & Research**, and **Leadership**, including a dedicated **Patent & Technology Transfer** showcase (`IN202641084492 A1`).
- **Interactive Metric Counters & Achievements:** Animated telemetry counters, clickable patent/certification cards, and verified credential links.
- **Integrated Contact Form:** Powered by [Web3Forms](https://web3forms.com) with real-time status feedback and spam protection.
- **Real-Time Telemetry & HUD:** Live Chennai (IST) clock, coordinate telemetry (`12.8406° N, 80.1534° E`), vertical social dock, and availability side tab.
- **Traffic Insights:** Privacy-friendly analytics via `@vercel/analytics`.
- **Accessibility & Performance:** Reduced-motion detection, optimized asset pipelines, lightweight custom router, and fast load times with Vite.

---

## 🛠️ Tech Stack

| Domain | Technologies |
|---|---|
| **Core Framework** | [React 19](https://react.dev/), [Vite](https://vitejs.dev/) |
| **Scrolling & Motion** | [Lenis](https://lenis.darkroom.engineering/), Custom HTML5 Canvas |
| **Styling** | Vanilla CSS (CSS Variables, Glassmorphism, CSS Grid & Flexbox) |
| **Typography** | Inter, JetBrains Mono, Outfit (via Google Fonts) |
| **Live Activity APIs** | GitHub Contributions API, LeetCode GraphQL (via `/api/leetcode`) |
| **Forms & Communication** | [Web3Forms](https://web3forms.com) API |
| **Analytics & Hosting** | [Vercel](https://vercel.com) & [Vercel Web Analytics](https://vercel.com/analytics) |
| **Linting & Code Quality** | [Oxlint](https://oxc.rs) |

---

## 📁 Project Structure

```text
Portfolio/
├── api/
│   └── leetcode.js        # Vercel serverless proxy for LeetCode GraphQL calendar
├── public/                # Static assets, avatar, certificates, and patent media
│   ├── certs/             # Certification images
│   └── patents/           # Patent publication & technology transfer media
├── src/
│   ├── components/        # Reusable UI & Canvas components
│   │   ├── BranchedMenu/  # Resume track switcher
│   │   ├── CodingActivity/# Unified GitHub + LeetCode contribution heatmap
│   │   ├── ExperienceCard/# Role & impact cards
│   │   ├── FilterBar/     # Projects search, category & view controls
│   │   ├── Footer/        # Telemetry footer & live IST clock
│   │   ├── HorizonBloom/  # Canvas-powered sunrise horizon bloom
│   │   ├── Loader/        # First-load intro transition
│   │   ├── Meteors/       # Canvas meteor animation
│   │   ├── Nav/           # Header navigation & track dropdown
│   │   ├── ProjectCard/   # 3D tilt project cards
│   │   ├── SideTab/       # Availability status tab
│   │   ├── SlingTop/      # Physics slingshot scroll-to-top button
│   │   ├── SocialDock/    # Vertical floating social dock
│   │   ├── TechIcon/      # Custom monochrome & brand SVG icons
│   │   └── TechText/      # Canvas-assisted display typography
│   ├── data/              # Projects, patents, certifications, tracks & activity
│   ├── hooks/             # Custom hooks (useReveal, useFilters)
│   ├── pages/             # Page components
│   │   ├── Home/          # Hero, About, Skills, Activity, Recognition, Contact
│   │   ├── Projects/      # Full projects gallery with filters
│   │   ├── ProjectDetail/ # Deep dive page per project slug
│   │   ├── Resume/        # Multi-track resume & patent showcase
│   │   └── NotFound/      # 404 handler
│   ├── router/            # Lightweight client-side router & hash navigation
│   ├── styles/            # Base styling & design tokens
│   ├── App.jsx            # Main app shell, Lenis smooth scroll & router provider
│   └── main.jsx           # React DOM root entry
├── .env.example           # Environment template
├── vercel.json            # Vercel deployment & SPA/API routing configuration
└── vite.config.js         # Vite configuration & local /api/leetcode dev middleware
```

---

## 📬 Contact & Connect

- **Author:** Krishan Gupta
- **Institution:** B.Tech CSE (AI & ML) — Vellore Institute of Technology (VIT Chennai)
- **Email:** [work.krishan.gupta@gmail.com](mailto:work.krishan.gupta@gmail.com)
- **LinkedIn:** [linkedin.com/in/krishangupta1607](https://linkedin.com/in/krishangupta1607)
- **GitHub:** [github.com/krishan-gupta](https://github.com/krishan-gupta)
- **LeetCode:** [leetcode.com/u/krishan_gupta](https://leetcode.com/u/krishan_gupta/)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
