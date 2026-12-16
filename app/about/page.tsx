import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { education, siteConfig, withBasePath } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About — Ammar Al-Saadi",
  description: "Engineering background and technical focus of Ammar Al-Saadi in Amman, Jordan.",
};

export default function AboutPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="container-editorial max-w-3xl">
        <p className="section-label">About</p>
        <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          {siteConfig.name}
        </h1>
        <p className="mt-2 font-mono text-xs text-ink-muted">
          Full-Stack Software Engineer @ DCTech · {siteConfig.location} · B.Sc. Software
          Engineering ({education.institution})
        </p>

        <div className="mt-8 space-y-5 border-t border-rule pt-8 text-base leading-relaxed text-ink-secondary">
          <p>
            I&apos;m a Full-Stack Software Engineer at <strong className="text-ink">DCTech</strong>{" "}
            in Amman, Jordan, building production web platforms, Arabic financial and ERP software,
            on-premise computer-vision appliances, and Windows CCTV/RTSP utilities.
          </p>
          <p>
            My day-to-day stack centers on{" "}
            <strong className="text-ink">
              Laravel (PHP 8.3), Nuxt 3 (Vue 3), Next.js, TypeScript, Python, and MySQL/SQLite
            </strong>
            . I care about clean database invariants, straightforward architectures that don&apos;t
            break in production, and fast, readable interfaces in both English (LTR) and Arabic
            (RTL).
          </p>
          <p>
            Alongside software development, I work directly on enterprise IT operations: client
            platform onboarding, Tier 1–2 remote technical support (AnyDesk), configuring corporate
            routers, switches, and gateways, deploying ZKTeco biometric attendance terminals and
            Hikvision/Dahua NVR/DVR cross-city remote surveillance, joining corporate workstations
            to company servers, and handling printers, intercoms, Windows deployments, and hardware
            upgrades.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-rule pt-8">
          <Link href="/projects" className="btn-ink text-xs">
            Selected Works
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a href={withBasePath(siteConfig.cvPdfPath)} download className="btn-outline text-xs">
            <Download className="h-3.5 w-3.5" />
            Download CV (PDF)
          </a>
          <Link href="/contact" className="btn-outline text-xs">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
