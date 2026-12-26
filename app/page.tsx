import Link from "next/link";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import {
  certifications,
  education,
  experience,
  projects,
  siteConfig,
  skillGroups,
  withBasePath,
} from "@/lib/projects";

export default function HomePage() {
  return (
    <div>
      {/* ==================== HERO ==================== */}
      <section className="border-b border-rule/80">
        <div className="container-main py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-secondary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
            <span>{siteConfig.availability}</span>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.6rem]">
            Full-Stack Software Engineer building{" "}
            <span className="text-brand-700">
              reliable web platforms, APIs &amp; applied AI.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-ink-secondary sm:text-[17px]">
            Software Engineer at DCTech in Amman specializing in MVC web applications, RESTful Web
            APIs, relational SQL databases, OWASP security hardening, and bilingual EN/AR user
            interfaces across Laravel, Nuxt 3, Next.js, TypeScript, and Python.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={withBasePath(siteConfig.cvPdfPath)} download className="btn-primary">
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </a>
            <Link href="/demos" className="btn-secondary">
              Explore Live Demos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Minimal Quick Contact Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <CopyButton value={siteConfig.email} label={siteConfig.email} />
            <CopyButton value={siteConfig.phoneDisplay} label={siteConfig.phoneDisplay} />
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-brand-700 hover:text-brand-700"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-brand-700 hover:text-brand-700"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Crisp Metrics Strip */}
          <dl className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-rule bg-white p-6 shadow-card sm:grid-cols-4 sm:gap-6">
            <div>
              <dt className="text-xs font-medium text-ink-muted">Shipped Systems</dt>
              <dd className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                6 Live Projects
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">Demo Access</dt>
              <dd className="mt-1 text-lg font-bold tracking-tight text-ink">Zero Login</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">On-Premise AI</dt>
              <dd className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                &lt;50ms ArcFace
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">Education</dt>
              <dd className="mt-1 text-lg font-bold tracking-tight text-ink tabular-nums">
                B.Sc. SWE · 3.16
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ==================== SELECTED WORK ==================== */}
      <section id="work" className="scroll-mt-20 border-b border-rule/80 py-20 sm:py-24">
        <div className="container-main">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-eyebrow">Selected Work</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
                Production Systems &amp; Live Demos
              </h2>
            </div>
            <Link
              href="/demos"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
            >
              View all interactive demos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ProjectsShowcase projects={projects} defaultFilter="All" />
        </div>
      </section>

      {/* ==================== EXPERIENCE & EDUCATION ==================== */}
      <section
        id="experience"
        className="scroll-mt-20 border-b border-rule/80 bg-paper-subtle/60 py-20 sm:py-24"
      >
        <div className="container-main">
          <p className="section-eyebrow">Background</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Experience &amp; Education
          </h2>

          <div className="mt-10 space-y-5">
            {experience.map((job) => (
              <article
                key={`${job.company}-${job.role}`}
                className="surface-card p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-rule pb-4 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-ink">{job.role}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-brand-700">
                      {job.company}
                    </p>
                  </div>
                  <div className="text-xs font-medium text-ink-muted sm:text-right">
                    <p className="font-semibold text-ink tabular-nums">{job.period}</p>
                    <p className="mt-0.5">
                      {job.location} · {job.type}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Education & Certifications Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="surface-card p-6 md:col-span-7">
              <p className="section-eyebrow">Education</p>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-ink">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-ink-secondary">
                {education.institution}, {education.location}
              </p>
              <p className="mt-2 text-xs font-semibold text-brand-700 tabular-nums">
                {education.period} · GPA {education.gpa}
              </p>
            </div>

            <div className="surface-card p-6 md:col-span-5">
              <p className="section-eyebrow">Certifications</p>
              <ul className="mt-3 space-y-3">
                {certifications.map((c) => (
                  <li key={c.title} className="border-b border-rule pb-2.5 last:border-b-0 last:pb-0">
                    <p className="text-sm font-bold text-ink">{c.title}</p>
                    <p className="mt-0.5 text-xs font-medium text-ink-muted">
                      {c.issuer} · {c.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TECHNICAL STACK ==================== */}
      <section className="border-b border-rule/80 py-20 sm:py-24">
        <div className="container-main">
          <p className="section-eyebrow">Capabilities</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Technical Stack
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.id} className="surface-card p-6">
                <h3 className="text-sm font-bold tracking-tight text-brand-700">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="pill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== EXECUTIVE CONTACT CTA ==================== */}
      <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
        <div className="container-main">
          <div className="rounded-3xl bg-brand-700 px-7 py-12 text-paper shadow-card-hover sm:px-12 sm:py-16">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-100">
                  Get In Touch
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-paper sm:text-4xl">
                  Let&apos;s build reliable software together.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-brand-100/90 sm:text-base">
                  Open to full-stack and backend engineering roles in Amman, hybrid, or remote.
                  Reach out directly via email or phone.
                </p>
              </div>

              <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-paper px-5 py-3 text-sm font-bold text-brand-700 transition-colors hover:bg-paper-subtle sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  {siteConfig.email}
                </a>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-brand-100">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-paper"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {siteConfig.phoneDisplay}
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-paper"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-paper"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
