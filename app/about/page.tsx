import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Cpu, Download, Network } from "lucide-react";
import MonogramMark from "@/components/MonogramMark";
import { education, siteConfig, withBasePath } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Engineering Profile — Ammar Al-Saadi",
  description:
    "Background, architectural philosophy, and combined full-stack software + enterprise IT systems capabilities of Ammar Al-Saadi in Amman, Jordan.",
};

const principles = [
  {
    icon: Code2,
    title: "Architecture Shaped by Real Constraints",
    body: "Whether migrating FaceAttend AI from Next.js to Laravel + SQLite to eliminate Node overhead on offline reception PCs or choosing a modular monolith for WATHEEQ ERP to preserve ACID accounting, every technical choice serves reliability and maintainability.",
  },
  {
    icon: Cpu,
    title: "Applied AI & Systems Engineering Without Cloud Lock-In",
    body: "Instead of fragile cloud wrappers, I build standalone systems with hard engineering guardrails — <50ms InsightFace dual-RTSP biometric recognition in FaceAttend AI and GPU-accelerated DXGI-to-NVR streaming with an auto-recovering Python watchdog.",
  },
  {
    icon: Network,
    title: "Software Plus Physical Enterprise IT Fluency",
    body: "Configuring routers, switches, ZKTeco biometric devices, Hikvision/Dahua NVRs, corporate servers, and remote AnyDesk client support gives me an uncommon end-to-end understanding of how real business software lives on real client hardware.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-architectural py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card p-7 sm:p-10">
          <div className="flex flex-col items-start gap-5 border-b border-slate-800 pb-8 sm:flex-row sm:items-center">
            <MonogramMark size="lg" />
            <div>
              <p className="section-kicker">Engineering Profile</p>
              <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-50 sm:text-4xl">
                {siteConfig.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-emerald-300">
                {siteConfig.roleTitle} · {siteConfig.positioning}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-400">
                {siteConfig.location} · B.Sc. Software Engineering ({education.institution})
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base">
            <p>
              I&apos;m a Full-Stack Software Engineer at <strong className="text-slate-100">DCTech</strong>{" "}
              (since April 2026) in Amman, Jordan, focused on delivering complete, production-ready
              business systems — from multi-vendor e-commerce (<strong className="text-slate-100">dctechshop.com</strong>)
              and Arabic financial platforms (<strong className="text-slate-100">Safi</strong>,{" "}
              <strong className="text-slate-100">Sanadat</strong>,{" "}
              <strong className="text-slate-100">WATHEEQ ERP</strong>,{" "}
              <strong className="text-slate-100">Cheques Generator</strong>) to standalone computer-vision
              appliances (<strong className="text-slate-100">FaceAttend AI</strong>) and CCTV streaming
              utilities (<strong className="text-slate-100">PC Screen-to-NVR Agent</strong>).
            </p>
            <p>
              My production toolkit centers on <strong className="text-slate-100">Laravel 11–13 / PHP 8.3</strong>,{" "}
              <strong className="text-slate-100">Nuxt 3 / Vue 3</strong>,{" "}
              <strong className="text-slate-100">Next.js / React / TypeScript</strong>, and{" "}
              <strong className="text-slate-100">Python (InsightFace, OpenCV, FFmpeg, Flask)</strong> —
              backed by relational MySQL/SQLite architecture, Docker, PHPUnit, and GitHub Actions CI/CD.
            </p>
            <p>
              Alongside software engineering, I operate at the infrastructure layer for business
              clients: onboarding clients onto live web platforms, delivering Tier 1–2 remote
              technical support via AnyDesk, configuring corporate routers/switches/gateways,
              deploying ZKTeco biometric attendance terminals and Hikvision/Dahua NVR/DVR remote
              monitoring, integrating corporate laptops/PCs to servers, and supporting printers,
              intercoms, OS installations, and workstation hardware upgrades.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4">
            {principles.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-xl border border-slate-800/90 bg-obsidian-950/70 p-5"
                >
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <Icon className="h-4 w-4" />
                    <h2 className="font-display text-base font-bold text-slate-50">{p.title}</h2>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.body}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6">
            <h2 className="font-display text-base font-bold text-slate-50">
              What I Bring to a Large Engineering Organization in Jordan
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {[
                "End-to-end feature ownership: schema design, API contracts, frontend UX, tests, and CI/CD deployment",
                "Native fluency in Arabic RTL enterprise software, regional accounting rules (JOD 3-decimal fils), and PDF engines",
                "Practical applied AI & computer vision engineering without cloud vendor lock-in",
                "Zero-friction collaboration across developers, IT operations, and B2B stakeholders",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary">
              Explore Systems
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={withBasePath(siteConfig.cvPdfPath)} download className="btn-secondary">
              <Download className="h-4 w-4 text-emerald-400" />
              Download CV (PDF)
            </a>
            <Link href="/contact" className="btn-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
