export type ProjectCategory =
  | "E-Commerce"
  | "Enterprise & ERP"
  | "AI & Vision"
  | "Systems & CCTV";

export type ProjectStatus =
  | "Live Production"
  | "Live Interactive Demo"
  | "Open Source";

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

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  role: string;
  headlineMetric: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  tradeoffs: EngineeringTradeoff[];
  stack: string[];
  architecture: ProjectArchitecture;
  liveUrl?: string;
  demoPath?: string;
  liveDemoUrl?: string;
  demoBadge?: string;
  screenshot: string;
  secondaryScreenshot?: { src: string; caption: string };
  githubUrl?: string;
  accessNote?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface SkillPillar {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  accent: "emerald" | "sky" | "indigo" | "amber" | "slate";
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export const siteConfig = {
  name: "Ammar Al-Saadi",
  initials: "AA",
  roleTitle: "Full-Stack Software Engineer",
  positioning: "Enterprise Web Platforms, Applied AI & IT Infrastructure",
  location: "Amman, Jordan",
  availability: "Open to Software Engineering Roles · Amman / Hybrid / Remote",
  email: "ammar.bzns@outlook.com",
  phoneDisplay: "+962 77 826 5676",
  phoneHref: "tel:+962778265676",
  whatsappHref: "https://wa.me/962778265676",
  github: "https://github.com/AmmarAl-saadi",
  githubHandle: "github.com/AmmarAl-saadi",
  linkedin: "https://www.linkedin.com/in/ammar-al-saadi",
  linkedinHandle: "linkedin.com/in/ammar-al-saadi",
  portfolioUrl: "https://ammaral-saadi.github.io/Portfolio",
  cvPdfPath: "/cv/Ammar_Al-Saadi_CV.pdf",
  cvDocxPath: "/cv/Ammar_Al-Saadi_CV.docx",
  heroLead:
    "Full-Stack Software Engineer at DCTech designing and shipping live commercial e-commerce platforms, Arabic ERP & financial applications, on-premise biometric AI appliances, and hardware-accelerated CCTV/RTSP systems across Laravel, Nuxt 3, Next.js, TypeScript, and Python — reinforced by hands-on corporate IT infrastructure, networking, ZKTeco, and NVR operations.",
};

export const impactMetrics = [
  {
    value: "8 Live UIs",
    label: "1 Live Store + 7 Real Frontend Previews",
    detail: "dctechshop.com live + 7 real multi-page app exports (no login)",
  },
  {
    value: "<50ms",
    label: "Edge Biometric Inference",
    detail: "On-premise InsightFace ArcFace 512-d over dual RTSP",
  },
  {
    value: "8 Systems",
    label: "Verified Real Builds",
    detail: "Every project backed by live preview & clean GitHub code",
  },
  {
    value: "Full-Cycle",
    label: "Software + Enterprise IT",
    detail: "Laravel/Nuxt/Python + networking, ZKTeco, NVR/DVR & corporate servers",
  },
];

export const projects: Project[] = [
  {
    slug: "dctech-shop-ecommerce-platform",
    title: "DCTech Shop",
    subtitle: "Multi-Vendor IT E-Commerce, B2B Quotations & AI Storefront",
    category: "E-Commerce",
    status: "Live Production",
    featured: true,
    year: "2026",
    role: "Full-Stack Software Engineer · DCTech",
    headlineMetric: "Live Production · dctechshop.com",
    summary:
      "Commercial IT hardware, laptop, CCTV, and networking marketplace live in Jordan. Decoupled Nuxt 3 SSR/PWA storefront paired with a Laravel 11 API, hybrid POS, B2B WQ- quotation engine, Gemini AI assistant, and real-time WebSocket chat.",
    problem:
      "DCTech needed a unified commerce system serving online retail customers, B2B institutional buyers requesting formal quotations, walk-in physical store POS transactions, and Arabic/English product datasheets without fragmented tools.",
    solution:
      "Engineered a decoupled Nuxt 3 + Vue 3 + Pinia storefront backed by a Laravel 11 REST API and MySQL. Delivered sequential WQ-prefixed quotations with multi-admin assignment, real-time Laravel Echo/Reverb chat, on-the-fly Arabic PDF datasheets with QR codes, and a Gemini-powered catalog assistant.",
    highlights: [
      "Decoupled Nuxt 3 SSR/PWA storefront with seamless English (LTR) & Arabic (RTL) switching, JSON-LD SEO, and automated sitemaps",
      "B2B Quotation Engine (WQ- serialization) with multi-admin assignment, bulk pricing tables, and branded PDF export",
      "Context-aware customer support assistant powered by Google Gemini with dynamic catalog injection and bilingual Q&A",
      "Real-time WebSocket layer (Laravel Echo / Reverb / Pusher) powering live customer support chat and order updates",
      "Hybrid POS, multi-vendor portal, on-the-fly Arabic PDF datasheets (DomPDF / mPDF / Ar-PHP + QR codes), and Instagram post designer",
      "Dual deployment pipeline: Docker Compose for local parity and automated packaging for cPanel production releases",
    ],
    tradeoffs: [
      {
        decision: "Decoupled Nuxt 3 SSR Frontend + Laravel 11 API",
        rationale:
          "Separated catalog SEO/SSR performance and PWA caching from transactional order, quotation, and admin business logic while sharing one API across storefront, POS, and admin portals.",
      },
      {
        decision: "Dual Docker + cPanel Release Workflow",
        rationale:
          "Guaranteed reproducible local environments via Docker Compose while supporting cost-efficient production hosting on DCTech's existing infrastructure.",
      },
    ],
    stack: [
      "Laravel 11",
      "Nuxt 3",
      "Vue 3",
      "Pinia",
      "MySQL",
      "Laravel Echo / Reverb",
      "Google Gemini API",
      "Docker",
      "PWA",
      "Arabic RTL / PDF",
    ],
    architecture: {
      nodes: [
        { label: "Nuxt 3 SSR / PWA", sublabel: "Storefront · RTL/EN · POS", tier: "client" },
        { label: "Laravel 11 REST API", sublabel: "Orders · WQ-Quotes · RBAC", tier: "core" },
        { label: "Reverb + Gemini + PDF", sublabel: "WebSockets · AI Chat · Ar-PHP", tier: "engine" },
        { label: "MySQL + Media Store", sublabel: "Catalog · Invoices · Logs", tier: "data" },
      ],
      protocolNote: "REST JSON · WebSockets (Echo/Reverb) · SSR Hydration",
      deploymentModel: "Docker Compose (Dev) -> Live Production at dctechshop.com",
    },
    liveUrl: "https://dctechshop.com",
    screenshot: "/screenshots/dctechshop.png",
    demoBadge: "Live Production · dctechshop.com",
    githubUrl: "https://github.com/AmmarAl-saadi/DCTech-Shop",
  },
  {
    slug: "faceattend-ai-biometric-appliance",
    title: "FaceAttend AI",
    subtitle: "Standalone On-Premise Biometric Attendance & VIP Reception Appliance",
    category: "AI & Vision",
    status: "Live Interactive Demo",
    featured: true,
    year: "2026",
    role: "Creator & Systems Architect",
    headlineMetric: "<50ms Local Match · Dual RTSP",
    summary:
      "100% standalone on-premise biometric appliance processing dual RTSP CCTV streams locally via Python/InsightFace (SCRFD + ArcFace 512-d) paired with a Laravel 11 HR payroll & VIP hospitality console sharing an embedded SQLite datastore.",
    problem:
      "Enterprises and hospitality venues need contactless biometric attendance and VIP guest recognition over existing IP CCTV cameras — without cloud privacy leaks, internet downtime, or recurring per-seat SaaS fees.",
    solution:
      "Architected a dual-service offline appliance: a multi-threaded Python 3.11 vision daemon (port 8765) extracting 512-d ArcFace embeddings from RTSP streams in under 50ms, paired with a Laravel 11 console (port 8000) for shift rules, leave approvals, payroll PDFs, and VIP reception alerts.",
    highlights: [
      "Multi-threaded dual-RTSP stream ingestion (Entrance & Exit) with SCRFD detection and ArcFace Buffalo_L 512-d cosine matching (<50ms)",
      "Corporate HR Mode: work shifts, grace periods, late/overtime calculation, leave workflows, and audit-ready PDF payroll generation",
      "VIP Hospitality Mode: instant arrival banner & chime, dietary/seating preferences, visit chronology with HD face crops, and unknown-face clustering",
      "1-Click Windows Appliance Installer (install_system.bat) bundling portable PHP/Python runtimes, SHA-256 licensing, Windows Firewall rules, and zero-terminal VBScript autostart",
      "Camera tuning presets calibrated for both 1–2m reception desks and 3–6m ceiling-mounted IP cameras",
    ],
    tradeoffs: [
      {
        decision: "Migrated UI from Next.js/React to Laravel 11 + Blade + SQLite",
        rationale:
          "Eliminated Node.js memory overhead and build-step fragility on client reception PCs, shrinking the appliance to two self-healing local services sharing one embedded SQLite database.",
      },
      {
        decision: "100% On-Premise Facial Vector Storage vs. Cloud Vision APIs",
        rationale:
          "Ensured total biometric data sovereignty, $0 recurring cloud operating cost, and uninterrupted 24/7 operation during ISP outages.",
      },
    ],
    stack: [
      "Laravel 11",
      "Python 3.11",
      "InsightFace (ArcFace)",
      "SCRFD",
      "OpenCV",
      "SQLite",
      "RTSP / CCTV",
      "Windows Services",
      "DomPDF",
    ],
    architecture: {
      nodes: [
        { label: "Dual RTSP IP Cameras", sublabel: "Entrance / Exit CCTV Feeds", tier: "client" },
        { label: "Python Vision Daemon", sublabel: "Port 8765 · SCRFD + ArcFace", tier: "engine" },
        { label: "Laravel 11 Console", sublabel: "Port 8000 · HR Payroll & VIP", tier: "core" },
        { label: "Local SQLite + Vault", sublabel: "512-d Vectors · Shift Logs", tier: "data" },
      ],
      protocolNote: "RTSP H.264 -> Local HTTP Heartbeat -> Shared SQLite",
      deploymentModel: "1-Click Offline Windows Appliance (Zero Terminal)",
    },
    demoPath: "/demos/faceattend",
    liveDemoUrl: "/live-demos/faceattend/index.html",
    demoBadge: "33 Real Pages · VIP & Corporate HR",
    screenshot: "/screenshots/faceattend.png",
    secondaryScreenshot: {
      src: "/screenshots/faceattend-hr.png",
      caption: "Corporate HR Mode — Biometric Attendance Log & Shift Verification",
    },
    githubUrl: "https://github.com/AmmarAl-saadi/FaceAttend-AI",
  },
  {
    slug: "watheeq-erp-financial-core",
    title: "WATHEEQ ERP (وثيق)",
    subtitle: "Enterprise Resource Planning & Financial Core for Jordan & GCC",
    category: "Enterprise & ERP",
    status: "Live Interactive Demo",
    featured: true,
    year: "2026",
    role: "Creator & Lead Backend Architect",
    headlineMetric: "72+ Commits · Interactive Demo",
    summary:
      "Modular monolithic Laravel ERP engineered around Jordanian and Gulf accounting, tax compliance, and double-entry financial workflows with strict auditability and clean service boundaries.",
    problem:
      "Regional SMEs and enterprise finance teams struggle with Western ERP suites that lack native Arabic RTL workflows, Jordanian/GCC tax structures, and three-decimal JOD currency precision.",
    solution:
      "Designed and actively iterated (72+ commits on GitHub) a Laravel enterprise financial core structuring general ledger mechanics, invoicing, tax compliance, and operational modules inside a maintainable modular monolith.",
    highlights: [
      "Built specifically around Jordanian and Gulf financial, accounting, and regulatory standards",
      "Clean Laravel modular architecture with strict separation between domain financial rules, HTTP controllers, and persistence",
      "High-velocity, disciplined Git engineering history (72+ incremental commits on GitHub)",
      "Arabic-first enterprise UX conventions tailored for finance operators and corporate audits",
    ],
    tradeoffs: [
      {
        decision: "Modular Monolith over Premature Microservices",
        rationale:
          "Preserved strict ACID database transactions across financial ledger entries and invoicing without distributed saga complexity, while keeping domain modules cleanly decoupled.",
      },
    ],
    stack: [
      "Laravel",
      "PHP 8.3",
      "MySQL",
      "Modular Monolith",
      "Financial Core",
      "Arabic RTL",
      "Tax Compliance",
      "Git",
    ],
    architecture: {
      nodes: [
        { label: "Finance & Ops UI", sublabel: "Arabic/EN ERP Workspace", tier: "client" },
        { label: "Domain Modules", sublabel: "Ledger · Tax · Invoicing", tier: "core" },
        { label: "Validation & Policy", sublabel: "RBAC · Audit Trail Engine", tier: "engine" },
        { label: "Relational ACID DB", sublabel: "Double-Entry Financial Store", tier: "data" },
      ],
      protocolNote: "ACID Transactions · Strict Domain Service Boundaries",
      deploymentModel: "Enterprise On-Premise / Cloud Linux Stack",
    },
    demoPath: "/demos/watheeq",
    liveDemoUrl: "/live-demos/watheeq/index.html",
    demoBadge: "98 Real ERP Modules · Arabic RTL",
    screenshot: "/screenshots/watheeq.png",
    githubUrl: "https://github.com/AmmarAl-saadi/WATHEEQ",
  },
  {
    slug: "safi-merchant-profit-treasury",
    title: "Safi (صافي)",
    subtitle: "Executive Merchant Per-Piece Profit, Treasury & Financial Suite",
    category: "Enterprise & ERP",
    status: "Live Interactive Demo",
    featured: true,
    year: "2026",
    role: "Creator & Full-Stack Software Engineer",
    headlineMetric: "JOD 3-Decimal · Zero-Login Demo",
    summary:
      "Arabic-first merchant financial platform tracking piece-by-piece purchase/sale lifecycles, supplier & customer ledgers, treasury cashflow, employee accounts, and automated daily/monthly/yearly P&L reports.",
    problem:
      "Merchants trading serialized or individual high-value units lose visibility into true net profit per piece, unsettled pending deals, operating expenses, and exact JOD fils balances when relying on spreadsheets.",
    solution:
      "Built a Laravel 13 + PHP 8.3 financial platform enforcing strict relational integrity (unique sales.purchase_id, chronological date guards, settled-only P&L accounting, and loss safeguards) with offline-bundled Chart.js analytics, Ar-PHP Arabic PDF reporting, and a 10-criteria PHPUnit test suite.",
    highlights: [
      "Per-piece inventory & margin lifecycle: unique 1:1 purchase-to-sale constraint returning stock automatically on sale reversal",
      "Exact financial accounting rules: only settled ('done') transactions hit Gross/Net Profit while pending items track in an executive pending ledger",
      "Centralized Jordanian Dinar (JOD, 3 decimal fils) monetary formatter, loss-below-cost UI safeguards, and chronological date integrity checks",
      "Complete back-office modules: Counterparties (suppliers/customers), Purchase Invoices, Treasury Transactions, Employee Ledgers, Expenses, and Other Income",
      "Zero-CDN bundled Chart.js financial visualizations, CSV/PDF reports (DomPDF + Ar-PHP), Laravel Pint PSR-12, and automated PHPUnit acceptance tests",
    ],
    tradeoffs: [
      {
        decision: "Database-Enforced Referential & State Invariants + PHPUnit Suite",
        rationale:
          "Enforcing unique purchase_id keys and deletion guards at both schema and domain levels prevents orphaned inventory or corrupted profit totals — verified by automated acceptance tests across 10 accounting criteria.",
      },
    ],
    stack: [
      "Laravel 13",
      "PHP 8.3",
      "Tailwind CSS 4",
      "Alpine.js",
      "Chart.js",
      "MySQL / SQLite",
      "DomPDF + Ar-PHP",
      "PHPUnit",
      "Laravel Pint",
    ],
    architecture: {
      nodes: [
        { label: "Arabic-First RTL UI", sublabel: "Blade · Alpine · Chart.js", tier: "client" },
        { label: "Laravel 13 Core", sublabel: "Purchases · Sales · Treasury", tier: "core" },
        { label: "Accounting Engine", sublabel: "JOD 3-Dec · Loss & Date Guards", tier: "engine" },
        { label: "MySQL / SQLite", sublabel: "Strict FK & Unique Invariants", tier: "data" },
      ],
      protocolNote: "Server-Rendered RTL + Automated PHPUnit Accounting Tests",
      deploymentModel: "Self-Hosted Laravel 13 Web Application · © Ammar Al-Saadi",
    },
    demoPath: "/demos/safi",
    liveDemoUrl: "/live-demos/safi/index.html",
    demoBadge: "14 Real Laravel Pages · Chart.js & RTL",
    screenshot: "/screenshots/safi.png",
    githubUrl: "https://github.com/AmmarAl-saadi/Safi",
  },
  {
    slug: "sanadat-arabic-voucher-task-platform",
    title: "Sanadat (سندات)",
    subtitle: "Arabic Operational Vouchers & Field-Team Task Management",
    category: "Enterprise & ERP",
    status: "Live Interactive Demo",
    featured: true,
    year: "2026",
    role: "Creator & Full-Stack Software Engineer",
    headlineMetric: "RTL PDFs & Tasks · Zero-Login Demo",
    summary:
      "Operational paperwork and technician task platform built on Laravel 13 powering maintenance, delivery, receipt, and site-inspection vouchers (سند صيانة / تسليم / استلام / كشف موقع) with photo attachments and RTL PDF generation.",
    problem:
      "Field IT and service teams relied on paper vouchers that were difficult to search, audit, reprint, or connect to assigned daily technician tasks.",
    solution:
      "Engineered a Laravel 13 + PHP 8.3 web application with sequentially numbered multi-type vouchers, line items, site photo uploads, admin approval gates, employee task checklists, and print-ready Arabic RTL PDF exports.",
    highlights: [
      "End-to-end voucher lifecycle (Maintenance, Delivery, Receipt, Site Report) with sequential numbering, line items, and multi-photo attachments",
      "Integrated Task Management module where admins assign daily jobs and field engineers track and toggle completion status",
      "Arabic-shaped print-ready PDF vouchers powered by DomPDF + Ar-PHP with full reprint and archive history",
      "User approval workflow and centralized admin panel for voucher status control and per-employee audit trails",
    ],
    tradeoffs: [
      {
        decision: "Unified Voucher + Technician Task Workflow",
        rationale:
          "Keeping field tasks and formal client vouchers in one lightweight mobile-friendly Laravel 13 app eliminated context switching for on-site technicians.",
      },
    ],
    stack: [
      "Laravel 13",
      "PHP 8.3",
      "Blade",
      "Tailwind CSS 4",
      "Vite",
      "MySQL",
      "DomPDF + Ar-PHP",
    ],
    architecture: {
      nodes: [
        { label: "Field & Admin Web UI", sublabel: "Mobile-Ready Arabic RTL", tier: "client" },
        { label: "Laravel 13 Services", sublabel: "Vouchers · Tasks · Approvals", tier: "core" },
        { label: "Ar-PHP PDF Engine", sublabel: "Shaped RTL Print Documents", tier: "engine" },
        { label: "MySQL + Media Store", sublabel: "Voucher Items · Site Photos", tier: "data" },
      ],
      protocolNote: "Sequential Numbering -> Admin Approval -> PDF Archive",
      deploymentModel: "Self-Hosted Laravel 13 Web Application · © Ammar Al-Saadi",
    },
    demoPath: "/demos/sanadat",
    liveDemoUrl: "/live-demos/sanadat/index.html",
    demoBadge: "7 Real Laravel Pages · Vouchers & Tasks",
    screenshot: "/screenshots/sanadat.png",
    githubUrl: "https://github.com/AmmarAl-saadi/Sanadat",
  },
  {
    slug: "pc-screen-to-nvr-streaming-agent",
    title: "PC Screen-to-NVR Streaming Agent",
    subtitle: "Hardware-Accelerated DXGI-to-RTSP/ONVIF IP Camera Bridge",
    category: "Systems & CCTV",
    status: "Live Interactive Demo",
    featured: true,
    year: "2026",
    role: "Systems & Infrastructure Engineer",
    headlineMetric: "24/7 Watchdog · Hikvision/Dahua",
    summary:
      "Windows systems agent that converts any workstation display into a standards-compliant H.264 RTSP IP camera (:8554) using DXGI Desktop Duplication, GPU encoding (NVENC/QSV), and MediaMTX for 24/7 NVR recording.",
    problem:
      "Businesses with existing Hikvision/Dahua NVR surveillance infrastructure needed reliable 24/7 screen recording of POS/cashier PCs stored centrally on their NVR without heavy CPU load or fragile screen-capture apps.",
    solution:
      "Built a self-healing Python ServiceWatchdog orchestrating DirectX Desktop Duplication + GPU hardware encoding (NVENC/QSV priority with libx264 fallback) into a MediaMTX RTSP/ONVIF server, paired with a Flask/Waitress local health dashboard (:8080) and 1-click Windows startup scripts.",
    highlights: [
      "Zero-impact screen capture via Windows DXGI Desktop Duplication + GPU encoder priority chain (h264_nvenc -> h264_qsv -> libx264)",
      "Auto-recovering Python ServiceWatchdog automatically restarts FFmpeg/MediaMTX on crash, signal interruption, or display resolution change",
      "Validated with Hikvision/Dahua NVRs (including ONVIF path routing and 0.0.0.0 IPv4 bind stability) and VLC",
      "Built-in Waitress/Flask status dashboard (:8080) exposing live pipeline health, auth credentials, and exact RTSP URL templates",
      "Silent VBScript background startup, credential rotation utility, and automated Windows Firewall configuration scripts",
    ],
    tradeoffs: [
      {
        decision: "Standards-Based RTSP/ONVIF Stream over Custom Recorder Server",
        rationale:
          "Leveraging existing client NVR storage, retention policies, and mobile viewing apps eliminated the need to build or maintain separate video storage servers.",
      },
    ],
    stack: [
      "Python",
      "DXGI Desktop Duplication",
      "FFmpeg (NVENC/QSV)",
      "MediaMTX",
      "RTSP / ONVIF",
      "Flask + Waitress",
      "YAML",
      "Windows Automation",
    ],
    architecture: {
      nodes: [
        { label: "Windows Display (DXGI)", sublabel: "Hardware Frame Capture", tier: "client" },
        { label: "FFmpeg GPU Encoder", sublabel: "NVENC / QSV / libx264", tier: "engine" },
        { label: "MediaMTX + Watchdog", sublabel: "RTSP :8554 · Auto-Heal", tier: "core" },
        { label: "Hikvision / Dahua NVR", sublabel: "24/7 Recording + :8080 UI", tier: "data" },
      ],
      protocolNote: "DXGI -> H.264 Hardware Pipe -> RTSP/ONVIF :8554",
      deploymentModel: "Silent Windows Background Service + Local Health Dashboard",
    },
    demoPath: "/demos/screen-to-nvr",
    liveDemoUrl: "/live-demos/screen-to-nvr/index.html",
    demoBadge: "Live Status Console UI (:8080)",
    screenshot: "/screenshots/screen-to-nvr.png",
    githubUrl: "https://github.com/AmmarAl-saadi/PC-Screen-to-NVR-Agent",
  },
  {
    slug: "cheques-management-printing-system",
    title: "Cheques Generator (MENA)",
    subtitle: "Corporate Bank Cheque Precision Printing & Approval Suite",
    category: "Enterprise & ERP",
    status: "Live Interactive Demo",
    featured: false,
    year: "2026",
    role: "Full-Stack Developer",
    headlineMetric: "4 Jordan Banks · Web + Electron",
    summary:
      "Bilingual corporate cheque issuance and printing platform supporting Arab Bank, Housing Bank, Jordan Kuwait Bank, and Unified Jordan Model templates with real-time pixel preview, Arabic Tafqeet amount-in-words, and an Electron desktop client.",
    problem:
      "Accounting teams manually writing or typing corporate cheques across multiple Jordanian bank layouts face misalignment waste, misspelled Arabic words, and zero centralized issuance audit trail.",
    solution:
      "Developed a real-time synchronized canvas preview paired with a custom Arabic/English amount-in-words & Dinar/Fils formatting engine, mPDF print-ready export, admin approval middleware with SMTP notifications, and an optional Electron desktop client.",
    highlights: [
      "Pixel-accurate real-time cheque preview supporting 4 Jordanian bank templates (Arab Bank, Housing Bank, Jordan Kuwait Bank, Unified Jordan Model)",
      "Custom currency & Arabic Tafqeet engine separating Dinars and Fils across JOD, USD, and EUR with RTL/LTR suffix positioning",
      "High-fidelity print-ready landscape layouts and portrait audit summary PDF reports via mPDF",
      "Admin user-approval middleware with automated SMTP notifications and searchable date-range historical ledger",
      "Packaged alongside an Electron desktop wrapper for finance workstations",
    ],
    tradeoffs: [
      {
        decision: "DOM-Synchronized Real-Time Canvas + Dedicated Print Stylesheets",
        rationale:
          "Allowed finance clerks to verify exact mm-level field alignment on screen before feeding physical bank cheque leaves into office printers.",
      },
    ],
    stack: [
      "Laravel",
      "Blade",
      "Tailwind CSS",
      "Alpine.js",
      "mPDF / DomPDF",
      "Electron",
      "MySQL",
      "SMTP",
    ],
    architecture: {
      nodes: [
        { label: "Web & Electron UI", sublabel: "Live Cheque Canvas Preview", tier: "client" },
        { label: "Laravel MVC Core", sublabel: "Approval Gate · Audit Log", tier: "core" },
        { label: "Tafqeet & mPDF", sublabel: "Arabic Words · 4 Bank Grids", tier: "engine" },
        { label: "MySQL + SMTP", sublabel: "Cheque History · Alerts", tier: "data" },
      ],
      protocolNote: "Real-Time Canvas Sync -> Precision Landscape Print / PDF",
      deploymentModel: "Web App + Electron Office Desktop Client",
    },
    demoPath: "/demos/cheques",
    liveDemoUrl: "/live-demos/cheques/index.html",
    demoBadge: "4 Real Pages · Live Cheque Canvas & Tafqeet",
    screenshot: "/screenshots/cheques.png",
    githubUrl: "https://github.com/AmmarAl-saadi/Cheques-Generator",
  },
  {
    slug: "brada-bilingual-apparel-commerce",
    title: "BRADA Commerce",
    subtitle: "Bilingual RTL/LTR Apparel Storefront & Operations Portal",
    category: "E-Commerce",
    status: "Live Interactive Demo",
    featured: false,
    year: "2026",
    role: "Creator & Full-Stack Developer",
    headlineMetric: "Laravel 12 · Interactive Demo",
    summary:
      "Modern bilingual (English/Arabic RTL) apparel storefront and administrative commerce portal built on Laravel 12 and PHP 8.3 with clean catalog workflows and order management.",
    problem:
      "Retail apparel brands in the Levant need a fast, mobile-first bilingual storefront with clean administrative control over inventory, categories, and customer orders without bloated plugins.",
    solution:
      "Engineered a streamlined Laravel 12 + PHP 8.3 storefront and admin portal featuring native Arabic/English RTL switching, structured product management, and maintainable server-rendered performance.",
    highlights: [
      "Built on modern Laravel 12 & PHP 8.3 architecture with clean MVC separation",
      "Full English (LTR) and Arabic (RTL) storefront and admin experience",
      "Dedicated merchant admin portal for catalog, variants, and order fulfillment",
      "Public open-source repository demonstrating clean modern Laravel conventions",
    ],
    tradeoffs: [
      {
        decision: "Server-Rendered Laravel 12 Stack for Fast Time-to-Market",
        rationale:
          "Delivered sub-second initial page loads, straightforward SEO, and low operational overhead compared to maintaining separate frontend/backend deployments.",
      },
    ],
    stack: ["Laravel 12", "PHP 8.3", "Blade", "Tailwind CSS", "MySQL", "Arabic RTL"],
    architecture: {
      nodes: [
        { label: "Bilingual Storefront", sublabel: "Mobile-First EN / AR RTL", tier: "client" },
        { label: "Laravel 12 Backend", sublabel: "Catalog · Cart · Admin Portal", tier: "core" },
        { label: "Localization Layer", sublabel: "Dynamic RTL / LTR Routing", tier: "engine" },
        { label: "MySQL Store", sublabel: "Products · Orders · Users", tier: "data" },
      ],
      protocolNote: "Server-Rendered MVC · Native Bilingual Localization",
      deploymentModel: "Standard PHP 8.3 / Nginx Deployment · © Ammar Al-Saadi",
    },
    demoPath: "/demos/brada",
    liveDemoUrl: "/live-demos/brada/index.html",
    demoBadge: "169 Real Pages · EN / AR Storefront",
    screenshot: "/screenshots/brada.png",
    githubUrl: "https://github.com/AmmarAl-saadi/BRADA",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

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
    summary:
      "Full-stack software engineering for DCTech's commercial and internal web platforms combined with client onboarding, enterprise IT systems deployment, networking, and Tier 1–2 remote technical support.",
    bullets: [
      "Architected, launched, and maintain DCTech's flagship commercial e-commerce platform (dctechshop.com — Laravel 11 + Nuxt 3 + MySQL) featuring bilingual EN/AR RTL storefronts, B2B WQ- quotations, hybrid POS, Google Gemini chatbot, real-time WebSocket chat, and Arabic PDF datasheets.",
      "Engineered production Laravel 13 Arabic business platforms: Safi (per-piece merchant profit, treasury & employee ledgers, JOD 3-decimal precision, automated PHPUnit suite) and Sanadat (sequential operational vouchers with photo attachments, RTL PDF export, and technician task management).",
      "Manage client web-platform onboarding, role-based account provisioning, and service activation so commercial clients can immediately operate on DCTech's web platforms.",
      "Deliver Tier 1–2 remote technical support and troubleshooting via AnyDesk, resolving software, Windows OS, printer, and network issues for business clients.",
      "Configure and commission enterprise IT & physical security infrastructure: routers, switches, and gateways; Synology NAS (LAN shared storage & local backups); ZKTeco biometric fingerprint attendance terminals; Hikvision/Dahua NVR/DVR surveillance with remote cross-city mobile monitoring; network printers; and multi-unit building intercom systems.",
      "Execute corporate workstation deployments including fresh Windows OS & software installations, joining corporate laptops/PCs to centralized company servers/domains, and workstation hardware upgrades (HDD/SSD, RAM).",
    ],
    tags: [
      "Laravel 11–13",
      "Nuxt 3 / Vue 3",
      "MySQL",
      "Docker / cPanel",
      "AnyDesk Tier 1–2",
      "Networking",
      "ZKTeco",
      "NVR / DVR",
    ],
  },
  {
    role: "Technical Support Engineer Trainee",
    company: "Telecom Cube — Operations Department",
    location: "Amman, Jordan",
    period: "2023 – 2024",
    type: "Operations Training",
    summary:
      "Fleet telematics hardware provisioning, B2B technical support, and internal troubleshooting knowledge base authoring.",
    bullets: [
      "Programmed and configured GPS vehicle tracking devices for commercial fleet clients; diagnosed connectivity, SIM/APN, firmware, and telemetry configuration issues across diverse hardware models.",
      "Provided Tier 1/2 technical support to B2B clients, resolving live system errors and documenting recurring failure patterns in an internal knowledge base to reduce average ticket resolution time.",
      "Collaborated with operations engineers to streamline device provisioning workflows and improve onboarding efficiency for new enterprise fleet deployments.",
    ],
    tags: ["GPS Telematics", "B2B Tier 1/2 Support", "Firmware Diagnostics", "Ops Documentation"],
  },
];

export const skillPillars: SkillPillar[] = [
  {
    id: "backend",
    title: "Backend & Enterprise APIs",
    subtitle: "Clean architecture, ACID ledgers & real-time services",
    accent: "emerald",
    items: [
      "Laravel 11 / 12 / 13 (PHP 8.2–8.3, Eloquent, Services)",
      "Python 3.11 (Flask, Waitress, Service Watchdog Daemons)",
      "RESTful API Design, RBAC & Multi-Admin Workflows",
      "Real-Time WebSockets (Laravel Echo / Reverb / Pusher)",
      "Arabic PDF Engines (DomPDF, mPDF, Ar-PHP Shaping)",
      "Modular Monolith & Clean MVC Architecture",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Arabic RTL UX",
    subtitle: "SSR storefronts, executive dashboards & desktop wrappers",
    accent: "sky",
    items: [
      "Nuxt.js 3 (Vue 3, Pinia, SSR, PWA)",
      "Next.js 14 (App Router) & React",
      "TypeScript & Modern ES6+ JavaScript",
      "Tailwind CSS 3/4, Alpine.js & Blade Templates",
      "Bilingual English (LTR) / Arabic (RTL) Design Systems",
      "Chart.js Analytics & Electron Desktop Wrappers",
    ],
  },
  {
    id: "ai",
    title: "Applied AI, Vision & Streaming",
    subtitle: "On-premise computer vision & hardware-accelerated media",
    accent: "indigo",
    items: [
      "InsightFace (SCRFD Detection + ArcFace 512-d Embeddings)",
      "OpenCV & Dual-RTSP Real-Time Frame Pipelines (<50ms)",
      "Google Gemini API Integration (Context-Aware Catalog Chat)",
      "FFmpeg GPU Encoding (NVENC / QSV / libx264)",
      "DXGI Desktop Duplication & MediaMTX (RTSP / ONVIF)",
    ],
  },
  {
    id: "devops",
    title: "Databases, Testing & DevOps",
    subtitle: "Automated quality checks, containers & reliable rollouts",
    accent: "amber",
    items: [
      "MySQL & SQLite (WAL Mode, Relational Invariants)",
      "Docker & Docker Compose (Reproducible Environments)",
      "Git, GitHub & GitHub Actions CI/CD (GitHub Pages)",
      "PHPUnit Acceptance Suites & Laravel Pint (PSR-12)",
      "Nginx, cPanel Deployments & Windows Firewall Automation",
    ],
  },
  {
    id: "infra",
    title: "Enterprise IT, Networking & Field Ops",
    subtitle: "Field-proven corporate IT infrastructure & client support",
    accent: "slate",
    items: [
      "Network Configuration: Enterprise Routers, Switches, Gateways & Synology NAS (LAN/SMB Storage)",
      "ZKTeco Biometric Fingerprint Time & Attendance Devices",
      "CCTV / NVR / DVR Systems & Cross-City Mobile Remote Viewing",
      "Tier 1–2 Remote Technical Support (AnyDesk) & Client Platform Onboarding",
      "Corporate Server & Domain Integration for Laptops & PCs",
      "Windows OS & Enterprise Software Provisioning, Network Printers, Building Intercoms & Hardware Upgrades (SSD/HDD, RAM)",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  institution: "Al-Balqa Applied University",
  location: "Jordan",
  period: "2021 – 2025",
  gpa: "3.16 / 4.0",
  capstone: "FaceAttend AI — Standalone On-Premise Biometric Attendance & VIP Hospitality Appliance",
  coursework: [
    "Object-Oriented Programming",
    "Data Structures & Algorithms",
    "Database Systems",
    "Software Architecture",
    "Web Development",
    "Computer Networks",
    "Operating Systems",
  ],
};

export const certifications = [
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta (Coursera Verified · P97AKBXUZQXM)",
    year: "Jul 2024",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta (Coursera Verified · F8BKXYMC7T56)",
    year: "Jul 2024",
  },
  {
    title: "Production Laravel, Docker & GitHub Actions CI/CD",
    issuer: "DCTech Commercial Engineering",
    year: "2026",
  },
];
