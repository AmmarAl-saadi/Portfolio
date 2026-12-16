import type { Metadata } from "next";
import { Download, ExternalLink, FileText } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import {
  certifications,
  education,
  experience,
  featuredProjects,
  siteConfig,
  skillPillars,
  withBasePath,
} from "@/lib/projects";

export const metadata: Metadata = {
  title: "Resume / CV — Ammar Al-Saadi",
  description:
    "ATS-optimized resume of Ammar Al-Saadi — Full-Stack Software Engineer specializing in Backend, Applied AI, Enterprise Systems, and Corporate IT Operations in Amman, Jordan.",
};

export default function ResumePage() {
  return (
    <div className="bg-architectural py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Download toolbar */}
        <div className="no-print mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold text-slate-50">
              Curriculum Vitae — {siteConfig.name}
            </p>
            <p className="text-xs text-slate-400">
              ATS-optimized format tailored for enterprise &amp; product engineering roles in Jordan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={withBasePath(siteConfig.cvPdfPath)}
              download
              className="btn-primary py-2.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={withBasePath(siteConfig.cvDocxPath)}
              download
              className="btn-secondary py-2.5 text-xs"
            >
              <FileText className="h-3.5 w-3.5 text-sky-400" />
              Download DOCX
            </a>
            <PrintButton />
          </div>
        </div>

        {/* Printable ATS Resume Sheet */}
        <article className="print-sheet rounded-2xl border border-slate-800 bg-slate-950/90 p-7 sm:p-10">
          {/* Header */}
          <header className="border-b border-slate-800 pb-6">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-50 print:text-slate-950">
              {siteConfig.name.toUpperCase()}
            </h1>
            <p className="mt-1 text-base font-semibold text-emerald-400 print:text-slate-800">
              {siteConfig.roleTitle} · {siteConfig.positioning}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-300 print:text-slate-700">
              <span>{siteConfig.location}</span>
              <span>{siteConfig.phoneDisplay}</span>
              <a href={`mailto:${siteConfig.email}`} className="underline-offset-2 hover:underline">
                {siteConfig.email}
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                {siteConfig.linkedinHandle}
              </a>
              <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:underline">
                {siteConfig.githubHandle}
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 print:text-slate-900">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 print:text-slate-800">
              Full-Stack Software Engineer at DCTech and Software Engineering graduate (Al-Balqa
              Applied University) building production commercial web platforms, Arabic ERP &amp;
              financial systems, on-premise computer-vision appliances, and hardware-accelerated
              streaming utilities across Laravel (PHP 8.2–8.3), Nuxt 3 (Vue 3), Next.js/React,
              TypeScript, Python, and MySQL/SQLite. Uniquely bridges end-to-end software delivery
              with hands-on enterprise IT systems engineering — spanning Tier 1–2 remote technical
              support (AnyDesk), client platform onboarding, network infrastructure (routers,
              switches, gateways), ZKTeco biometric devices, Hikvision/Dahua NVR/DVR cross-city
              remote surveillance, corporate server workstation integration, and hardware/OS
              provisioning.
            </p>
          </section>

          {/* Skills */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 print:text-slate-900">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-2 text-sm text-slate-300 print:text-slate-800">
              {skillPillars.map((p) => (
                <p key={p.id}>
                  <span className="font-semibold text-slate-100 print:text-slate-950">
                    {p.title}:{" "}
                  </span>
                  {p.items.join(" · ")}
                </p>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 print:text-slate-900">
              Professional Experience
            </h2>
            <div className="mt-4 space-y-6">
              {experience.map((job) => (
                <div key={`${job.company}-${job.role}`}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-base font-bold text-slate-50 print:text-slate-950">
                      {job.role} — <span className="text-emerald-300 print:text-slate-800">{job.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                      {job.period} · {job.location}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-slate-300 print:text-slate-800">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400 print:bg-slate-900" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Key Systems */}
          <section className="mt-7">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 print:text-slate-900">
              Flagship Engineering Projects
            </h2>
            <div className="mt-3 space-y-3.5">
              {featuredProjects.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-slate-100 print:text-slate-950">
                      {p.title}{" "}
                      <span className="font-normal text-slate-400 print:text-slate-600">
                        — {p.subtitle}
                      </span>
                    </p>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400 print:text-slate-700"
                      >
                        {p.liveUrl.replace("https://", "")}
                        <ExternalLink className="h-3 w-3 no-print" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certs */}
          <section className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 print:text-slate-900">
                Education
              </h2>
              <p className="mt-2 text-sm font-bold text-slate-100 print:text-slate-950">
                {education.degree}
              </p>
              <p className="text-xs text-slate-300 print:text-slate-700">
                {education.institution} · {education.period} · GPA {education.gpa}
              </p>
              <p className="mt-1.5 text-xs text-slate-400 print:text-slate-600">
                Capstone: {education.capstone}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-emerald-400 print:text-slate-900">
                Certifications
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300 print:text-slate-700">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <span className="font-semibold text-slate-100 print:text-slate-900">
                      {c.title}
                    </span>{" "}
                    ({c.issuer}, {c.year})
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
