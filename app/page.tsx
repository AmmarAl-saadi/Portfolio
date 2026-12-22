import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import {
  certifications,
  education,
  experience,
  projects,
  siteConfig,
  skillPillars,
  withBasePath,
} from "@/lib/projects";

export default function HomePage() {
  return (
    <div>
      {/* ==================== HERO ==================== */}
      <section className="border-b border-rule">
        <div className="container-editorial py-16 sm:py-24">
          <p className="section-label">
            Full-Stack Software Engineer · DCTech · Amman, Jordan
          </p>

          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-normal leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
            Building production web platforms, Arabic financial systems, and{" "}
            <span className="italic">on-premise AI software.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
            Software Engineer at DCTech working across Laravel, Nuxt 3, Next.js, TypeScript, and
            Python. I also handle enterprise IT infrastructure — networking, ZKTeco biometric
            devices, NVR/DVR remote surveillance, corporate servers, and Tier 1–2 client support.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={withBasePath(siteConfig.cvPdfPath)} download className="btn-ink">
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </a>
            <Link href="/demos" className="btn-outline">
              Try Live Demos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="https://github.com/AmmarAl-saadi/Al-saadi-Shop"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Al-Saadi Shop
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Direct Links Row */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-rule pt-6 text-xs text-ink-secondary">
            <CopyButton value={siteConfig.email} label={siteConfig.email} />
            <CopyButton value={siteConfig.phoneDisplay} label={siteConfig.phoneDisplay} />
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-editorial font-mono"
            >
              LinkedIn ↗
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="link-editorial font-mono"
            >
              GitHub ↗
            </a>
          </div>

          {/* 4-Column Flat Architectural Summary Strip */}
          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-rule pt-8 sm:grid-cols-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Current Role
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">DCTech (Apr 2026 – Now)</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Online Previews
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">1 Live Store + 7 Demos</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Edge Vision
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">&lt;50ms ArcFace RTSP</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                Education
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">B.Sc. SWE · BAU (3.16)</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ==================== SELECTED WORKS INDEX ==================== */}
      <section id="work" className="scroll-mt-20 border-b border-rule py-16 sm:py-24">
        <div className="container-editorial">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-label">Selected Works · 01 — 08</p>
              <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Production Systems &amp; Interactive Demos
              </h2>
            </div>
            <Link
              href="/demos"
              className="link-editorial font-mono text-xs text-ink-secondary hover:text-ink"
            >
              Open all zero-login demos →
            </Link>
          </div>

          <ProjectsShowcase projects={projects} defaultFilter="All" />
        </div>
      </section>

      {/* ==================== TECHNICAL SPECIFICATION SHEET ==================== */}
      <section
        id="capabilities"
        className="scroll-mt-20 border-b border-rule bg-paper-subtle py-16 sm:py-24"
      >
        <div className="container-editorial">
          <div className="mb-10 max-w-xl">
            <p className="section-label">Technical Specification</p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Core Stack &amp; Enterprise IT
            </h2>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {skillPillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-6"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-[11px] text-ink-muted">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-0.5 text-sm font-semibold text-ink">{pillar.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-muted">{pillar.subtitle}</p>
                </div>
                <div className="md:col-span-8">
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm text-ink-secondary sm:grid-cols-2">
                    {pillar.items.map((item) => (
                      <li key={item} className="leading-relaxed">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCE & EDUCATION ==================== */}
      <section id="experience" className="scroll-mt-20 border-b border-rule py-16 sm:py-24">
        <div className="container-editorial">
          <p className="section-label">Career &amp; Background</p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
            Experience
          </h2>

          <div className="mt-10 divide-y divide-rule border-t border-rule">
            {experience.map((job) => (
              <article
                key={`${job.company}-${job.role}`}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-xs font-medium text-ink">{job.period}</p>
                  <p className="mt-1 text-sm font-medium text-ink-secondary">{job.company}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                    {job.location} · {job.type}
                  </p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-serif text-2xl font-normal text-ink">{job.role}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-rule pt-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="section-label">Education</p>
              <h3 className="mt-3 font-serif text-2xl font-normal text-ink">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {education.institution} · {education.period} · GPA {education.gpa}
              </p>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted">
                {education.coursework.join(" · ")}
              </p>
            </div>
            <div className="md:col-span-5">
              <p className="section-label">Certifications</p>
              <ul className="mt-3 space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="border-b border-rule pb-2.5 last:border-b-0">
                    <p className="text-sm font-medium text-ink">{c.title}</p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      {c.issuer} · {c.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== DIRECT CONTACT ==================== */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="section-label">Availability</p>
              <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Open to full-stack and backend engineering roles in Jordan.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
                Available for on-site Amman teams, hybrid schedules, or remote engineering. Reach
                out directly via email, phone, or LinkedIn.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 md:col-span-5 md:items-end">
              <a href={`mailto:${siteConfig.email}`} className="btn-ink w-full sm:w-auto">
                {siteConfig.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs text-ink-secondary">
                <a href={siteConfig.phoneHref} className="link-editorial">
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={withBasePath(siteConfig.cvPdfPath)}
                  download
                  className="link-editorial text-ink"
                >
                  Download CV (PDF)
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-editorial"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
