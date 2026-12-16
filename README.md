# Ammar Al-Saadi — Software Engineering Portfolio

Executive engineering portfolio built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, showcasing production enterprise platforms, Arabic ERP & financial systems, on-premise computer vision appliances, offline RAG agents, and .NET applications.

**Live Site:** [ammaral-saadi.github.io/Portfolio](https://ammaral-saadi.github.io/Portfolio/)  
**Contact:** [ammar.bzns@outlook.com](mailto:ammar.bzns@outlook.com) · [LinkedIn](https://www.linkedin.com/in/ammar-al-saadi) · [GitHub](https://github.com/AmmarAl-saadi) · +962 77 826 5676

---

## Architecture & Highlights

- **Executive Dark-Mode Design System:** Built for 30-second technical recruiter scanning with clean visual hierarchy, Plus Jakarta Sans / Inter / JetBrains Mono typography, and zero visual clutter.
- **Interactive System Architecture Blueprints:** Every project includes a structured 4-tier system topology diagram (`Edge/UI -> Core API -> Engine -> Storage`) plus documented architectural trade-offs.
- **Domain Filterable Showcase:** Filter across `Flagship`, `Enterprise & ERP`, `AI & Vision`, `E-Commerce`, and `Systems & .NET`.
- **Interactive Web Resume + Downloads:** Dedicated `/resume` route with print-ready CSS and 1-click PDF & DOCX CV downloads.
- **Static Export & CI/CD Ready:** Configured with `output: "export"` and `.github/workflows/deploy.yml` for automated GitHub Pages deployment (also Vercel-compatible).

## Routes

| Route | Purpose |
|---|---|
| `/` | Executive hero, KPI strip, flagship systems showcase, 5-pillar capabilities matrix, career timeline & hiring CTA |
| `/projects` | Filterable catalog of all 12 production & engineering systems |
| `/projects/[slug]` | Deep architectural case study with system blueprint, problem/solution & trade-offs |
| `/resume` | Interactive print-friendly ATS resume with PDF & DOCX downloads |
| `/about` | Engineering philosophy & hybrid Full-Stack + Enterprise IT background |
| `/contact` | Direct hiring channels with 1-click copy utilities |

## Local Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run typecheck # strict TypeScript verification
npm run build     # static export to ./out
```
