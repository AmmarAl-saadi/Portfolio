# Ammar Al-Saadi — Software Engineering Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live%20Site-Portfolio-66001F?style=for-the-badge)](https://ammaral-saadi.github.io/Portfolio)
[![Live Demos](https://img.shields.io/badge/Interactive%20Demos-Zero%20Login-52001A?style=for-the-badge)](https://ammaral-saadi.github.io/Portfolio/demos)
[![Next.js](https://img.shields.io/badge/Next.js-14%20SSG-2B1B21?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)

> **Live Portfolio:** https://ammaral-saadi.github.io/Portfolio  
> **Zero-Login Interactive Demos:** https://ammaral-saadi.github.io/Portfolio/demos

Minimalist software engineering portfolio and **zero-login interactive demo hub** built with **Next.js 14 (Static Export), TypeScript, and Tailwind CSS** using 100% self-hosted **`Plus Jakarta Sans`** typography and a unified **Burgundy (`#66001F`) & Cream (`#FEFCEF`)** design system.

---

## Featured Systems (All Zero-Login Demos)
1. **Al-Saadi Shop** — Decoupled Laravel 11 REST API + Nuxt 3 e-commerce platform (`1,678` products, `238` categories, B2B quotes, WebSocket chat, Gemini AI).
2. **AI Face Recognition (Hospitality Edition)** — 100% on-premise Python 3.11 / FastAPI / InsightFace ArcFace 512-d VIP reception appliance with HMAC-SHA256 sessions.
3. **Safi (صافي)** — Laravel 13 merchant profit, inventory & treasury suite with 3-decimal JOD precision and ACID accounting.
4. **Cheques Generator (شيكاتي)** — Corporate bank cheque printing suite supporting 4 Jordanian banks and automated Arabic Tafqeet.
5. **Sanadat (سندات)** — Arabic RTL operational voucher and field-team task system with sequential numbering and PDF export.
6. **PC Screen-to-NVR Agent** — Python + DXGI + FFmpeg (NVENC/QSV) + MediaMTX RTSP/ONVIF watchdog turning Windows PCs into 24/7 NVR cameras.

## Architecture

```text
Portfolio/
├── app/
│   ├── page.tsx            # Minimalist single-page portfolio (Hero, Work, Experience, Stack, Contact)
│   ├── demos/              # Zero-login interactive demo hub & project redirects
│   ├── projects/[slug]/    # Dynamic SSG architecture & case study pages
│   ├── fonts/              # Self-hosted variable Plus Jakarta Sans (.woff2)
│   └── layout.tsx          # Metadata, favicon, Navbar & Footer shell
├── components/             # Clean focused UI components (Navbar, ProjectCard, ArchitectureDiagram, etc.)
├── lib/projects.ts         # Single source of truth for projects, experience, education & skills
├── public/                 # Exported live-demos/, screenshots/, CV PDF & favicon
└── START.bat / STOP.bat    # Silent local Windows launcher (port 3001)
```

## How to Run Locally

### Option 1 — Windows (1-Click, Silent)
- Double-click **`START.bat`** → launches silently at `http://localhost:3001`.
- Double-click **`STOP.bat`** → shuts down cleanly.

### Option 2 — Manual CLI
```bash
npm ci
npm run dev      # Local development server
npm run build    # Production static export (out/)
npm run typecheck
```

## License & Copyright
**Copyright © 2026 Ammar Al-Saadi.** All rights reserved. See [LICENSE](./LICENSE).  
[LinkedIn](https://www.linkedin.com/in/ammar-al-saadi) · [GitHub](https://github.com/AmmarAl-saadi) · ammar.bzns@outlook.com
