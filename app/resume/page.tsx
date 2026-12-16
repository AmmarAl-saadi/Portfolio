import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import {
  certifications,
  education,
  experience,
  projects,
  siteConfig,
  skillPillars,
  withBasePath,
} from "@/lib/projects";

export const metadata: Metadata = {
  title: "Resume — Ammar Al-Saadi",
  description:
    "ATS-optimized resume of Ammar Al-Saadi — Full-Stack Software Engineer in Amman, Jordan.",
};

export default function ResumePage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="container-editorial max-w-4xl">
        {/* Toolbar */}
        <div className="no-print mb-8 flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="section-label">Curriculum Vitae</p>
            <h1 className="mt-1 font-serif text-3xl font-normal text-ink">{siteConfig.name}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={withBasePath(siteConfig.cvPdfPath)}
              download
              className="btn-ink py-2 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={withBasePath(siteConfig.cvDocxPath)}
              download
              className="btn-outline py-2 text-xs"
            >
              <FileText className="h-3.5 w-3.5" />
              Download DOCX
            </a>
            <PrintButton />
          </div>
        </div>

        {/* Clean Printable Sheet */}
        <article className="print-sheet panel-flat p-7 sm:p-10">
          <header className="border-b border-rule pb-5">
            <h2 className="font-serif text-3xl font-medium text-ink">
              {siteConfig.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-ink-secondary">
              {siteConfig.roleTitle} — {siteConfig.positioning}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink-muted">
              <span>{siteConfig.location}</span>
              <span>{siteConfig.phoneDisplay}</span>
              <a href={`mailto:${siteConfig.email}`} className="link-editorial">
                {siteConfig.email}
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="link-editorial">
                {siteConfig.linkedinHandle}
              </a>
              <a href={siteConfig.github} target="_blank" rel="noreferrer" className="link-editorial">
                {siteConfig.githubHandle}
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h3 className="section-label text-ink">Summary</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Full-Stack Software Engineer at DCTech and Software Engineering graduate (Al-Balqa
              Applied University) building production commercial web platforms, Arabic ERP &amp;
              financial systems, on-premise computer-vision appliances, and hardware-accelerated
              CCTV/RTSP utilities across Laravel (PHP 8.2–8.3), Nuxt 3, Next.js, TypeScript, and
              Python — combined with enterprise IT networking, ZKTeco biometrics, NVR/DVR remote
              surveillance, corporate server integration, and Tier 1–2 client support.
            </p>
          </section>

          <section className="mt-7">
            <h3 className="section-label text-ink">Technical Skills &amp; Enterprise IT</h3>
            <div className="mt-3 space-y-2 text-sm text-ink-secondary">
              {skillPillars.map((p) => (
                <p key={p.id}>
                  <strong className="font-semibold text-ink">{p.title}: </strong>
                  {p.items.join(" · ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h3 className="section-label text-ink">Experience</h3>
            <div className="mt-4 space-y-6">
              {experience.map((job) => (
                <div key={`${job.company}-${job.role}`}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h4 className="text-sm font-semibold text-ink">
                      {job.role} — {job.company}
                    </h4>
                    <span className="font-mono text-xs text-ink-muted">
                      {job.period} · {job.location}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-secondary">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h3 className="section-label text-ink">Production &amp; Engineering Projects</h3>
            <div className="mt-3 space-y-3">
              {projects.map((p) => (
                <div key={p.slug}>
                  <p className="text-sm font-semibold text-ink">
                    {p.title}{" "}
                    <span className="font-normal text-ink-muted">— {p.subtitle}</span>
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-7 grid grid-cols-1 gap-6 border-t border-rule pt-6 sm:grid-cols-2">
            <div>
              <h3 className="section-label text-ink">Education</h3>
              <p className="mt-2 text-sm font-semibold text-ink">{education.degree}</p>
              <p className="text-xs text-ink-secondary">
                {education.institution} · {education.period} · GPA {education.gpa}
              </p>
            </div>
            <div>
              <h3 className="section-label text-ink">Certifications &amp; Languages</h3>
              <ul className="mt-2 space-y-1 text-xs text-ink-secondary">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <strong className="text-ink">{c.title}</strong> ({c.issuer}, {c.year})
                  </li>
                ))}
                <li className="pt-1">
                  <strong className="text-ink">Languages:</strong> Arabic (Native) · English
                  (Professional)
                </li>
              </ul>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
