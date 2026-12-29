export type ProjectCategory =
  | "E-Commerce"
  | "Enterprise & ERP"
  | "AI & Vision"
  | "Systems & CCTV";

export interface ArchNode {
  label: string;
  sublabel: string;
  tier: "client" | "core" | "engine" | "data";
}

export interface ProjectArchitecture {
  nodes: ArchNode[];
  protocolNote: string;
  deploymentModel: string;
}

export interface EngineeringTradeoff {
  decision: string;
  rationale: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  role: string;
  headlineMetric: string;
  summary: string;
  realLifeImpact: string;
  problem: string;
  solution: string;
  highlights: string[];
  tradeoffs: EngineeringTradeoff[];
  stack: string[];
  architecture: ProjectArchitecture;
  demoPath: string;
  liveDemoUrl: string;
  demoBadge: string;
  screenshot: string;
  gallery?: ProjectScreenshot[];
  githubUrl: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export const siteConfig = {
  name: "Ammar Al-Saadi",
  roleTitle: "Full-Stack Software Engineer",
  location: "Amman, Jordan",
  availability: "Open to Software Engineering Roles · Amman / Hybrid / Remote",
  email: "ammar.bzns@outlook.com",
  phoneDisplay: "+962 77 826 5676",
  phoneHref: "tel:+962778265676",
  github: "https://github.com/AmmarAl-saadi",
  linkedin: "https://www.linkedin.com/in/ammar-al-saadi",
  portfolioUrl: "https://ammaral-saadi.github.io/Portfolio",
  cvPdfPath: "/cv/Ammar_Al-Saadi_CV.pdf",
};

export const projects: Project[] = [
  {
    slug: "al-saadi-shop-ecommerce-platform",
    title: "Al-Saadi Shop",
    subtitle: "Decoupled E-Commerce Platform & B2B Storefront",
    category: "E-Commerce",
    year: "2026",
    role: "Full-Stack Software Engineer",
    headlineMetric: "1,678 Products · Laravel 11 + Nuxt 3",
    summary:
      "Bilingual IT hardware & security storefront with a decoupled Laravel 11 REST API, Nuxt 3/Vue 3 frontend, Blade admin portal, B2B quotations, real-time WebSocket chat, and Gemini AI assistant.",
    realLifeImpact:
      "Helps tech retailers and B2B IT buyers in Jordan browse 1,675+ verified hardware items, compare specs side-by-side, build instant carts, and request formal quotations or WhatsApp orders in Arabic or English — replacing slow phone-and-spreadsheet ordering.",
    problem:
      "Needed a fast, bilingual e-commerce platform serving online retail buyers, B2B quotation workflows, and back-office catalog management across 1,678 hardware products and 238 categories.",
    solution:
      "Built a decoupled Laravel 11 REST API paired with a Nuxt 3 + Vue 3 + Pinia storefront and a session-authenticated Blade admin portal. Optimized loading speed with HTTP response caching, Apache GZip compression, and long-term static asset caching.",
    highlights: [
      "Decoupled Laravel 11 REST API serving 1,678 products, 238 categories, and 61 brands with a role-based admin portal",
      "Bilingual English (LTR) & Arabic (RTL) storefront with product detail modals, wishlist, side-by-side compare, and cart",
      "B2B formal quotation generator, real-time WebSocket customer chat (Laravel Echo), and Google Gemini catalog assistant",
      "Profiled and resolved slow API responses via HTTP caching, GZip compression, and a clean UTF-8 database setup",
    ],
    tradeoffs: [
      {
        decision: "Decoupled Nuxt 3 Storefront + Blade Admin Portal",
        rationale:
          "Kept customer browsing ultra-responsive and mobile-API ready while maintaining rapid, low-overhead back-office management in Laravel Blade.",
      },
      {
        decision: "Strict CORS & Secret Hygiene",
        rationale:
          "Restricted cross-origin access to trusted frontend domains and excluded all environment secrets, SQL dumps, and private uploads from version control.",
      },
    ],
    stack: [
      "Laravel 11",
      "Nuxt 3",
      "Vue 3",
      "Pinia",
      "Tailwind CSS",
      "MySQL",
      "WebSockets",
      "Gemini AI",
      "Docker",
    ],
    architecture: {
      nodes: [
        { label: "Nuxt 3 Storefront", sublabel: "Vue 3 · Pinia · EN/AR RTL", tier: "client" },
        { label: "Laravel 11 REST API", sublabel: "Catalog · Orders · RBAC", tier: "core" },
        { label: "Echo + Gemini + Cache", sublabel: "WebSockets · AI · GZip", tier: "engine" },
        { label: "MySQL Database", sublabel: "1,678 Products · 238 Cats", tier: "data" },
      ],
      protocolNote: "REST JSON · WebSockets · HTTP Caching & GZip",
      deploymentModel: "Decoupled Laravel API + Nuxt 3 · Docker Ready",
    },
    demoPath: "/demos/al-saadi-shop",
    liveDemoUrl: "/live-demos/al-saadi-shop/index.html",
    demoBadge: "Interactive Storefront Demo",
    screenshot: "/screenshots/al-saadi-shop.png",
    gallery: [
      {
        src: "/screenshots/al-saadi-shop-catalog.png",
        alt: "Al-Saadi Shop filterable product catalog",
        caption: "Filterable catalog spanning 1,675+ products across categories, price ranges, and brands.",
      },
      {
        src: "/screenshots/al-saadi-shop-categories.png",
        alt: "Al-Saadi Shop categories and featured products grid",
        caption: "12 visual hardware categories with instant featured-product filtering and quick cart actions.",
      },
      {
        src: "/screenshots/al-saadi-shop-detail.png",
        alt: "Al-Saadi Shop product detail modal",
        caption: "Rich product detail modal with specs, warranty badge, wishlist, compare, and WhatsApp inquiry.",
      },
      {
        src: "/screenshots/al-saadi-shop-cart.png",
        alt: "Al-Saadi Shop shopping cart drawer",
        caption: "Slide-out shopping cart with live totals and one-click order submission via WhatsApp.",
      },
    ],
    githubUrl: "https://github.com/AmmarAl-saadi/Al-saadi-Shop",
  },
  {
    slug: "ai-face-recognition-appliance",
    title: "AI Face Recognition",
    subtitle: "On-Premise Biometric VIP Reception Appliance (Hospitality Edition)",
    category: "AI & Vision",
    year: "2026",
    role: "Creator & Systems Engineer",
    headlineMetric: "<50ms Local Match · Dual RTSP",
    summary:
      "100% offline biometric VIP recognition system built with Python 3.11, FastAPI, InsightFace ArcFace 512-d, OpenCV, and SQLite — hardened with HMAC-SHA256 signed sessions and brute-force rate limiting.",
    realLifeImpact:
      "Helps luxury hotels, lounges, and executive receptions recognize returning VIP guests instantly from existing IP cameras — alerting staff with the guest's preferred seat, drink, and allergy notes in real time while keeping all biometric data 100% private on-premise.",
    problem:
      "Hospitality venues need instant contactless VIP guest recognition over existing RTSP IP cameras without cloud privacy leaks, monthly API fees, or internet dependency.",
    solution:
      "Engineered a self-contained Python 3.11 + FastAPI appliance extracting 512-dimensional ArcFace embeddings locally in under 50ms over dual RTSP streams, backed by SQLAlchemy/SQLite and hardened against OWASP Top 10 threats.",
    highlights: [
      "Dual-RTSP IP camera pipeline using OpenCV, SCRFD face detection, and ArcFace 512-d matching (<50ms on-premise)",
      "Real-time VIP reception dashboard with arrival alerts, guest profiles, reservations, and unknown-face triage",
      "Hardened authentication: HMAC-SHA256 signed HttpOnly cookies with constant-time signature verification",
      "Per-IP brute-force login rate limiting (HTTP 429), salted bcrypt password hashing, admin role checks, and HTTP security headers",
    ],
    tradeoffs: [
      {
        decision: "100% On-Premise Vector Matching vs. Cloud Vision APIs",
        rationale:
          "Eliminated recurring per-frame cloud costs, preserved strict biometric guest privacy, and ensured uninterrupted LAN operation during ISP outages.",
      },
      {
        decision: "HMAC-SHA256 Signed Sessions + Local CSPRNG Secret",
        rationale:
          "Prevented client-side cookie forgery while keeping authentication lightweight with zero external identity broker dependencies.",
      },
    ],
    stack: [
      "Python 3.11",
      "FastAPI",
      "InsightFace",
      "OpenCV",
      "SQLAlchemy",
      "SQLite",
      "Dual RTSP",
      "HMAC-SHA256",
    ],
    architecture: {
      nodes: [
        { label: "Dual RTSP Cameras", sublabel: "Live IP LAN Feeds", tier: "client" },
        { label: "InsightFace Pipeline", sublabel: "SCRFD + ArcFace 512-d", tier: "engine" },
        { label: "FastAPI Web Server", sublabel: "HMAC Auth · RBAC · 429", tier: "core" },
        { label: "Local SQLite Vault", sublabel: "Embeddings · VIP Logs", tier: "data" },
      ],
      protocolNote: "RTSP Video -> Cosine Similarity (<50ms) -> Real-Time UI",
      deploymentModel: "1-Click Offline Windows Appliance",
    },
    demoPath: "/demos/faceattend",
    liveDemoUrl: "/live-demos/faceattend/index.html",
    demoBadge: "Live Multi-Page UI Demo",
    screenshot: "/screenshots/faceattend.png",
    gallery: [
      {
        src: "/screenshots/faceattend-guests.png",
        alt: "AI Face Recognition VIP guest directory",
        caption: "Enrolled VIP guest directory with membership tiers, visit frequency, and quick profile access.",
      },
      {
        src: "/screenshots/faceattend-guest-dossier.png",
        alt: "AI Face Recognition VIP guest 360 dossier",
        caption: "360° guest dossier with audio welcome script, allergy alerts, preferred table, and past orders.",
      },
      {
        src: "/screenshots/faceattend-gallery.png",
        alt: "AI Face Recognition reception arrival gallery",
        caption: "Timestamped arrival history gallery linking live RTSP detections to guest profiles.",
      },
      {
        src: "/screenshots/faceattend-unknown.png",
        alt: "AI Face Recognition unknown faces triage",
        caption: "Unknown-face triage queue allowing reception staff to review or enroll new guests safely.",
      },
    ],
    githubUrl: "https://github.com/AmmarAl-saadi/AI-Face-Recognition",
  },
  {
    slug: "safi-merchant-profit-treasury",
    title: "Safi (صافي)",
    subtitle: "Merchant Profit, Inventory & Treasury Accounting Suite",
    category: "Enterprise & ERP",
    year: "2026",
    role: "Creator & Full-Stack Software Engineer",
    headlineMetric: "JOD 3-Decimal ACID Ledger",
    summary:
      "Bilingual Laravel 13 merchant financial suite tracking per-piece purchase and sale margins with 3-decimal Jordanian Dinar precision, settled-only profit reporting, treasury ledgers, and Arabic RTL PDF reports.",
    realLifeImpact:
      "Helps shop owners and hardware traders know their exact net profit down to the Jordanian fils — preventing accidental below-cost sales, separating collected cash from unpaid customer debts, and keeping daily cashflow transparent without messy Excel sheets.",
    problem:
      "Merchants trading serialized or individual high-value units lose visibility into true net profit per piece, pending receivables, and exact JOD fils balances when relying on spreadsheets.",
    solution:
      "Built a Laravel 13 + PHP 8.3 accounting platform using fixed-point 3-decimal currency storage, atomic database transactions across sales, purchases, and treasury, settled-only profit rules, and offline Chart.js analytics.",
    highlights: [
      "Per-piece inventory and margin tracking with one-to-one purchase-to-sale linking and below-cost sale safeguards",
      "Settled-only profit & loss accounting that separates realized cash profit from unpaid customer receivables",
      "Exact Jordanian Dinar (3 decimal places / fils) storage and atomic multi-table updates so balances never drift",
      "Offline Chart.js analytics, employee and supplier ledgers, and print-ready Arabic RTL PDF financial reports",
    ],
    tradeoffs: [
      {
        decision: "Fixed-Point Decimal Storage & Atomic Transactions",
        rationale:
          "Prevented floating-point rounding errors on Jordanian Dinar amounts and guaranteed that linked inventory and treasury records always succeed or roll back together.",
      },
    ],
    stack: [
      "Laravel 13",
      "PHP 8.3",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js",
      "SQLite / MySQL",
      "DomPDF",
    ],
    architecture: {
      nodes: [
        { label: "Bilingual RTL UI", sublabel: "Blade · Alpine · Chart.js", tier: "client" },
        { label: "Laravel 13 MVC", sublabel: "Sales · Purchases · Treasury", tier: "core" },
        { label: "Accounting Engine", sublabel: "JOD 3-Dec · ACID Guards", tier: "engine" },
        { label: "Relational SQL DB", sublabel: "FK & Unique Invariants", tier: "data" },
      ],
      protocolNote: "Server-Rendered RTL · Transactional Ledger · PDF Reports",
      deploymentModel: "Self-Hosted Laravel 13 Web Application",
    },
    demoPath: "/demos/safi",
    liveDemoUrl: "/live-demos/safi/index.html",
    demoBadge: "14 Real Laravel Pages",
    screenshot: "/screenshots/safi.png",
    gallery: [
      {
        src: "/screenshots/safi-sales.png",
        alt: "Safi sales invoicing and margin tracking",
        caption: "Per-piece sales invoicing with instant unit cost, profit margin, and settlement status.",
      },
      {
        src: "/screenshots/safi-treasury.png",
        alt: "Safi treasury and cashflow ledger",
        caption: "Treasury & cashflow ledger separating completed inflows, outflows, and pending balances.",
      },
      {
        src: "/screenshots/safi-purchases.png",
        alt: "Safi purchases and inventory ledger",
        caption: "Inventory purchases view linking each stocked item directly to its supplier and unit cost.",
      },
      {
        src: "/screenshots/safi-parties.png",
        alt: "Safi customers and suppliers directory",
        caption: "Unified customers & suppliers directory with live purchase and sale transaction counts.",
      },
    ],
    githubUrl: "https://github.com/AmmarAl-saadi/Safi",
  },
  {
    slug: "cheques-management-printing-system",
    title: "Cheques Generator (شيكاتي)",
    subtitle: "Corporate Bank Cheque Precision Printing & Audit Suite",
    category: "Enterprise & ERP",
    year: "2026",
    role: "Full-Stack Software Engineer",
    headlineMetric: "4 Jordanian Banks · Arabic Tafqeet",
    summary:
      "Corporate bank cheque printing and audit ledger supporting 4 Jordanian bank templates, pixel-aligned live preview canvas, automated Arabic/English Tafqeet words (JOD/USD/EUR), and admin approvals.",
    realLifeImpact:
      "Helps finance departments stop wasting ruined cheque leaves and eliminate manual Arabic spelling mistakes — letting staff preview exact millimeter alignment, auto-convert numbers to Arabic/English words, print cleanly on 4 Jordanian bank templates, and keep an auditable log of every cheque issued.",
    problem:
      "Finance teams printing physical bank cheques across different Jordanian bank templates face alignment waste, manual Arabic spelling errors, and no centralized issuance audit log.",
    solution:
      "Engineered a Laravel web application featuring a synchronized live preview canvas, automated multi-currency Arabic Tafqeet engine, dedicated @media print coordinate templates, and role-based user approvals.",
    highlights: [
      "Pixel-aligned live cheque preview supporting 4 Jordanian bank templates (Arab Bank, Housing Bank, Jordan Kuwait Bank, Unified Model)",
      "Automated Arabic & English Tafqeet engine accurately converting Dinars/Fils and Dollars/Cents across JOD, USD, and EUR",
      "Dedicated print stylesheets that hide browser UI chrome, plus mPDF audit ledger exports",
      "Restricted CORS origins, portable SQLite/MySQL configuration, and server-side admin approval workflow",
    ],
    tradeoffs: [
      {
        decision: "DOM-Synchronized Canvas + Dedicated Per-Bank Print CSS",
        rationale:
          "Allowed finance staff to verify millimeter-level print alignment before feeding physical cheque leaves into office printers.",
      },
    ],
    stack: [
      "Laravel",
      "PHP",
      "Blade",
      "Tailwind CSS",
      "JavaScript",
      "mPDF",
      "SQLite / MySQL",
    ],
    architecture: {
      nodes: [
        { label: "Live Preview Canvas", sublabel: "Real-Time Cheque Alignment", tier: "client" },
        { label: "Laravel MVC Core", sublabel: "RBAC Approvals · Ledger", tier: "core" },
        { label: "Tafqeet & mPDF", sublabel: "Arabic Words · 4 Banks", tier: "engine" },
        { label: "SQLite / MySQL", sublabel: "Searchable Audit History", tier: "data" },
      ],
      protocolNote: "Live DOM Preview -> Precision Physical Print / PDF",
      deploymentModel: "Self-Hosted Laravel Web Application",
    },
    demoPath: "/demos/cheques",
    liveDemoUrl: "/live-demos/cheques/index.html",
    demoBadge: "Live Cheque Canvas & Tafqeet",
    screenshot: "/screenshots/cheques.png",
    gallery: [
      {
        src: "/screenshots/cheques-history.png",
        alt: "Cheques Generator issued cheque audit ledger",
        caption: "Searchable issuance ledger with multi-currency totals, date filters, and PDF exports.",
      },
      {
        src: "/screenshots/cheques-usd.png",
        alt: "Cheques Generator multi-currency preview",
        caption: "Multi-currency cheque preview supporting JOD, USD, and EUR with live Tafqeet conversion.",
      },
      {
        src: "/screenshots/cheques-report.png",
        alt: "Cheques Generator printable PDF audit report",
        caption: "Printable PDF cheque report summarizing totals, beneficiaries, and crossing status.",
      },
      {
        src: "/screenshots/cheques-admin.png",
        alt: "Cheques Generator admin user approval panel",
        caption: "Role-based admin panel managing staff account approvals before printing access is granted.",
      },
    ],
    githubUrl: "https://github.com/AmmarAl-saadi/Cheques-Generator",
  },
  {
    slug: "sanadat-arabic-voucher-task-platform",
    title: "Sanadat (سندات)",
    subtitle: "Arabic Operational Vouchers & Field-Team Task System",
    category: "Enterprise & ERP",
    year: "2026",
    role: "Creator & Full-Stack Software Engineer",
    headlineMetric: "4 Voucher Workflows · RTL PDFs",
    summary:
      "Arabic RTL voucher and field-team task system replacing paper maintenance, delivery, receipt, and site-inspection vouchers with sequential digital records, site photos, and admin approval workflows.",
    realLifeImpact:
      "Helps maintenance and field-service companies go completely paperless — technicians issue numbered delivery, maintenance, receipt, or inspection vouchers from the field while managers track tasks, approve completed work, and reprint clean Arabic PDFs anytime.",
    problem:
      "Field service teams relied on paper vouchers that were slow to archive, hard to audit, and disconnected from daily technician task assignments.",
    solution:
      "Built a mobile-friendly Laravel 13 application managing 4 operational voucher types, photo evidence uploads, technician task checklists, server-side admin approvals, and isolated RTL PDF print layouts.",
    highlights: [
      "Sequential digital vouchers across 4 operational types (Maintenance, Delivery, Receipt, Site Inspection) with site photos",
      "Integrated technician task checklist and server-side admin approval gates",
      "Isolated Arabic RTL PDF print templates via DomPDF + Ar-PHP for reliable reprinting",
      "Established the unified Burgundy & Cream design token system applied across the entire portfolio",
    ],
    tradeoffs: [
      {
        decision: "Isolated Print Stylesheets From Interactive Web UI CSS",
        rationale:
          "Ensured consistent A4 voucher geometry inside DomPDF regardless of modern browser layout updates.",
      },
    ],
    stack: [
      "Laravel 13",
      "PHP 8.3",
      "Blade",
      "Tailwind CSS",
      "SQLite / MySQL",
      "DomPDF + Ar-PHP",
    ],
    architecture: {
      nodes: [
        { label: "Mobile Arabic RTL UI", sublabel: "Field & Admin Portals", tier: "client" },
        { label: "Laravel 13 Core", sublabel: "Vouchers · Tasks · RBAC", tier: "core" },
        { label: "Ar-PHP PDF Engine", sublabel: "Print-Ready RTL Docs", tier: "engine" },
        { label: "SQL DB + Photos", sublabel: "Sequential Audit Store", tier: "data" },
      ],
      protocolNote: "Sequential Numbering -> Admin Gate -> RTL PDF Export",
      deploymentModel: "Self-Hosted Laravel 13 Web Application",
    },
    demoPath: "/demos/sanadat",
    liveDemoUrl: "/live-demos/sanadat/index.html",
    demoBadge: "7 Real Laravel Pages",
    screenshot: "/screenshots/sanadat.png",
    gallery: [
      {
        src: "/screenshots/sanadat-new.png",
        alt: "Sanadat issue new operational voucher form",
        caption: "Mobile-friendly voucher creation form across 4 operational types with itemized lines.",
      },
      {
        src: "/screenshots/sanadat-voucher.png",
        alt: "Sanadat printable Arabic voucher detail view",
        caption: "Printable Arabic RTL voucher detail view with itemized equipment table and PDF export.",
      },
      {
        src: "/screenshots/sanadat-status.png",
        alt: "Sanadat pending and completed approval queue",
        caption: "Admin approval queue filtering pending vs. completed vouchers with instant status toggles.",
      },
      {
        src: "/screenshots/sanadat-tasks.png",
        alt: "Sanadat field technician task checklist",
        caption: "Field technician task assignment and completion tracking linked to site operations.",
      },
    ],
    githubUrl: "https://github.com/AmmarAl-saadi/Sanadat",
  },
  {
    slug: "pc-screen-to-nvr-streaming-agent",
    title: "PC Screen-to-NVR Agent",
    subtitle: "Hardware-Accelerated Windows Screen-to-RTSP/ONVIF Bridge",
    category: "Systems & CCTV",
    year: "2026",
    role: "Systems & Infrastructure Engineer",
    headlineMetric: "24/7 Watchdog · Hikvision / Dahua",
    summary:
      "Lightweight Python background daemon converting any Windows workstation display into a 24/7 H.264 RTSP IP camera (:8554) with GPU encoding (NVENC/QSV), auto-healing watchdog, and local Flask console.",
    realLifeImpact:
      "Helps retail stores, pharmacies, and security rooms record cashier POS or operator PC screens 24/7 directly onto their existing Hikvision/Dahua NVR — saving the cost of HDMI capture cards and letting managers replay screen activity from the same CCTV app they already use.",
    problem:
      "POS and security rooms needed 24/7 workstation screen recording archived on existing Hikvision/Dahua NVRs without costly HDMI capture hardware or CPU-heavy recorders.",
    solution:
      "Engineered a Python watchdog orchestrating Windows DXGI Desktop Duplication, automatic GPU encoder fallback (NVENC -> QSV -> x264), MediaMTX RTSP/ONVIF streaming, and a local health dashboard (:8080).",
    highlights: [
      "Low-overhead Windows DXGI screen capture with automatic GPU encoder fallback (NVENC, Intel QuickSync, and CPU x264)",
      "Self-healing Python watchdog automatically recovering crashed FFmpeg or MediaMTX processes 24/7",
      "Validated with Hikvision & Dahua NVRs over RTSP/ONVIF (port 8554) with a credential rotation utility",
      "Local Flask health dashboard (port 8080) monitoring live stream uptime, bitrate, and encoder status",
    ],
    tradeoffs: [
      {
        decision: "Standards-Based RTSP/ONVIF Stream Over Custom Recording Server",
        rationale:
          "Reused existing client NVR storage, retention policies, and mobile apps instead of introducing a separate storage server.",
      },
    ],
    stack: [
      "Python",
      "DXGI",
      "FFmpeg (NVENC/QSV)",
      "MediaMTX",
      "RTSP / ONVIF",
      "Flask",
      "Windows Services",
    ],
    architecture: {
      nodes: [
        { label: "DXGI Screen Capture", sublabel: "Zero-Copy GPU Frames", tier: "client" },
        { label: "FFmpeg GPU Encoder", sublabel: "NVENC / QSV / x264", tier: "engine" },
        { label: "MediaMTX + Watchdog", sublabel: "RTSP :8554 · Auto-Heal", tier: "core" },
        { label: "Hikvision / Dahua NVR", sublabel: "24/7 Storage + :8080 UI", tier: "data" },
      ],
      protocolNote: "DXGI -> H.264 Hardware Pipe -> RTSP/ONVIF :8554",
      deploymentModel: "Silent Windows Background Service",
    },
    demoPath: "/demos/screen-to-nvr",
    liveDemoUrl: "/live-demos/screen-to-nvr/index.html",
    demoBadge: "Live Health Console (:8080)",
    screenshot: "/screenshots/screen-to-nvr.png",
    gallery: [
      {
        src: "/screenshots/screen-to-nvr-watchdog.png",
        alt: "PC Screen-to-NVR self-healing watchdog architecture",
        caption: "24/7 Python watchdog polling FFmpeg & MediaMTX and auto-recovering crashed streams in seconds.",
      },
      {
        src: "/screenshots/screen-to-nvr-encoder.png",
        alt: "PC Screen-to-NVR hardware encoder fallback pipeline",
        caption: "DXGI GPU capture with automatic fallback from NVIDIA NVENC to Intel QuickSync and CPU x264.",
      },
      {
        src: "/screenshots/screen-to-nvr-rtsp.png",
        alt: "PC Screen-to-NVR RTSP and ONVIF integration",
        caption: "Standard RTSP/ONVIF (:8554) stream endpoint with one-click credential rotation for NVRs.",
      },
      {
        src: "/screenshots/screen-to-nvr-topology.png",
        alt: "PC Screen-to-NVR multi-workstation LAN topology",
        caption: "On-premise deployment topology reusing existing Gigabit LAN and RAID NVR storage at $0 extra hardware.",
      },
    ],
    githubUrl: "https://github.com/AmmarAl-saadi/PC-Screen-to-NVR-Agent",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer",
    company: "DCTech (Digital Creativity Tech)",
    location: "Amman, Jordan",
    period: "April 2026 – Present",
    type: "Full-Time",
    bullets: [
      "Architect, develop, and maintain commercial MVC web applications and RESTful Web APIs using Laravel, Nuxt 3 (Vue 3/Pinia), Tailwind CSS, and MySQL — delivering bilingual EN/AR RTL UIs and automated Arabic PDF reports.",
      "Design normalized relational database schemas, enforce role-based access control (RBAC), and harden production apps with signed session authentication, rate limiting, CORS policies, and caching/GZip optimizations.",
      "Lead client platform onboarding, third-party integrations, technical documentation, and enterprise IT infrastructure rollouts (networking, Synology NAS, ZKTeco biometrics, Hikvision/Dahua NVR/DVR, domain joins, AnyDesk Tier 1–2).",
    ],
  },
  {
    role: "Technical Support Engineer Trainee",
    company: "Telecom Cube — Operations Department",
    location: "Amman, Jordan",
    period: "May 2025 – August 2025",
    type: "Traineeship",
    bullets: [
      "Provisioned, tested, and troubleshot GPS fleet tracking hardware and telemetry services (SIM/APN, firmware, connectivity) across enterprise client rollouts.",
      "Delivered Tier 1–2 B2B technical support and authored clear internal troubleshooting runbooks, streamlining onboarding and reducing recurring support tickets.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: "Backend & APIs",
    items: [
      "PHP 8.2–8.3",
      "Laravel 11–13",
      "Python 3.11",
      "FastAPI & Flask",
      "MVC Architecture",
      "RESTful Web APIs",
      "WebSockets (Echo)",
      "Arabic PDFs (DomPDF/mPDF)",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    items: [
      "HTML5 & CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "Vue 3 / Nuxt 3 (Pinia)",
      "React / Next.js 14",
      "Tailwind CSS",
      "Alpine.js & Blade",
      "Bilingual EN/AR RTL",
    ],
  },
  {
    id: "data-security",
    title: "Databases & Security",
    items: [
      "MySQL & SQLite WAL",
      "Schema Normalization",
      "ACID Transactions",
      "Query & Cache Tuning",
      "RBAC & Auth Guards",
      "HMAC-SHA256 Sessions",
      "OWASP / CORS / CSRF",
      "Rate Limiting",
    ],
  },
  {
    id: "ai-devops",
    title: "AI, DevOps & Enterprise IT",
    items: [
      "InsightFace & OpenCV",
      "Google Gemini API",
      "FFmpeg & RTSP/ONVIF",
      "Git & GitHub Actions",
      "Docker & Apache GZip",
      "Corporate Networking",
      "Synology NAS & ZKTeco",
      "Hikvision / Dahua NVR",
    ],
  },
];

export const education = {
  degree: "B.Sc. in Software Engineering",
  institution: "Al-Balqa Applied University",
  location: "Jordan",
  period: "2020 – 2025",
  gpa: "3.16 / 4.0",
};

export const certifications = [
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta · Coursera",
    year: "Jul 2024",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta · Coursera",
    year: "Jul 2024",
  },
];
