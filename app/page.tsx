import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Network,
  Phone,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import CopyButton from "@/components/CopyButton";
import MonogramMark from "@/components/MonogramMark";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import {
  certifications,
  education,
  experience,
  impactMetrics,
  projects,
  siteConfig,
  skillPillars,
  withBasePath,
} from "@/lib/projects";

const pillarIcons: Record<string, typeof Server> = {
  backend: Server,
  frontend: Layers,
  ai: Cpu,
  devops: Database,
  infra: Network,
};

const pillarAccentClasses: Record<string, string> = {
  emerald: "border-emerald-500/30 text-emerald-300 bg-emerald-500/10",
  sky: "border-sky-500/30 text-sky-300 bg-sky-500/10",
  indigo: "border-indigo-500/30 text-indigo-300 bg-indigo-500/10",
  amber: "border-amber-500/30 text-amber-300 bg-amber-500/10",
  slate: "border-slate-600/50 text-slate-200 bg-slate-800/70",
};

export default function HomePage() {
  return (
    <div className="bg-architectural">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative border-b border-slate-800/70">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left primary positioning */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {siteConfig.availability}
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                {siteConfig.name}
                <span className="mt-2 block bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl lg:text-[2.1rem]">
                  {siteConfig.roleTitle} — {siteConfig.positioning}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {siteConfig.heroLead}
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#work" className="btn-primary">
                  Explore Production Systems
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={withBasePath(siteConfig.cvPdfPath)} download className="btn-secondary">
                  <Download className="h-4 w-4 text-emerald-400" />
                  Download CV (PDF)
                </a>
                <Link href="/demos" className="btn-secondary">
                  Live Online Demos
                </Link>
              </div>

              {/* Instant contact utility bar */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-6">
                <CopyButton value={siteConfig.email} label={siteConfig.email} />
                <CopyButton value={siteConfig.phoneDisplay} label={siteConfig.phoneDisplay} />
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-slate-300" />
                  GitHub
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>

            {/* Right executive summary card */}
            <aside className="surface-card p-6 lg:col-span-4">
              <div className="flex items-center gap-4 border-b border-slate-800 pb-5">
                <MonogramMark size="md" />
                <div>
                  <p className="font-display text-base font-bold text-slate-50">
                    Engineering Dossier
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    {siteConfig.location}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Current Role
                  </dt>
                  <dd className="mt-1 font-medium text-slate-100">
                    Software Engineer @ DCTech
                  </dd>
                  <dd className="text-xs text-slate-400">
                    Full-Stack Development + Enterprise IT Ops
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Core Production Stack
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {["Laravel 11–13", "Nuxt 3 / Vue 3", "Next.js / TS", "Python / CV", "MySQL / SQLite", "Docker / CI"].map(
                      (s) => (
                        <span key={s} className="pill-tag">
                          {s}
                        </span>
                      )
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Live Store &amp; Zero-Login Demos
                  </dt>
                  <dd className="mt-1.5 space-y-1.5 font-mono text-xs">
                    <a
                      href="https://dctechshop.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/70 px-3 py-1.5 text-emerald-300 hover:border-emerald-500/40"
                    >
                      <span>dctechshop.com (Live Store)</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <Link
                      href="/demos/safi"
                      className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/70 px-3 py-1.5 text-sky-300 hover:border-sky-500/40"
                    >
                      <span>Safi · Interactive Demo</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <Link
                      href="/demos/sanadat"
                      className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/70 px-3 py-1.5 text-sky-300 hover:border-sky-500/40"
                    >
                      <span>Sanadat · Interactive Demo</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <Link
                      href="/demos"
                      className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 hover:bg-emerald-500/20"
                    >
                      <span>All 7 Zero-Login Sandboxes</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          {/* Impact KPI Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-5 backdrop-blur-sm"
              >
                <p className="font-display text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
                  {m.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-300">{m.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SELECTED PRODUCTION SYSTEMS ==================== */}
      <section id="work" className="scroll-mt-20 border-b border-slate-800/70 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">
                <Terminal className="h-3.5 w-3.5" />
                Selected Systems &amp; Case Studies
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Production-Grade Software &amp; AI Architecture
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Every system below solves a real commercial, financial, biometric, or operational
                constraint. Open any case study for the full system topology and architectural
                trade-offs.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 hover:text-emerald-300"
            >
              View All {projects.length} Systems
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <ProjectsShowcase projects={projects} defaultFilter="Flagship" />
        </div>
      </section>

      {/* ==================== ENGINEERING CAPABILITIES MATRIX ==================== */}
      <section
        id="capabilities"
        className="scroll-mt-20 border-b border-slate-800/70 bg-obsidian-900/40 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="section-kicker">
              <ShieldCheck className="h-3.5 w-3.5" />
              Technical Architecture Matrix
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Full-Stack Depth Plus Real-World Enterprise IT
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Built for high-impact Jordan engineering teams — combining production Laravel/PHP,
              Nuxt 3 / Next.js TypeScript frontends, Python computer vision &amp; streaming
              pipelines, and hands-on physical corporate IT &amp; networking operations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillPillars.map((pillar, idx) => {
              const Icon = pillarIcons[pillar.id] || Server;
              const isWide = idx === skillPillars.length - 1;
              return (
                <div
                  key={pillar.id}
                  className={`surface-card p-6 ${isWide ? "md:col-span-2 lg:col-span-2" : ""}`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${pillarAccentClasses[pillar.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-50">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400">{pillar.subtitle}</p>
                    </div>
                  </div>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-1">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== EXPERIENCE & EDUCATION ==================== */}
      <section id="experience" className="scroll-mt-20 border-b border-slate-800/70 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="section-kicker">
              <Briefcase className="h-3.5 w-3.5" />
              Career Track Record
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Experience &amp; Engineering Ownership
            </h2>
          </div>

          <div className="space-y-6">
            {experience.map((job) => (
              <article key={`${job.company}-${job.role}`} className="surface-card p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
                        {job.role}
                      </h3>
                      <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                        {job.type}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {job.company} · <span className="text-slate-400">{job.location}</span>
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-medium text-slate-400">
                    {job.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{job.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Education + Certifications Bento */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="surface-card p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Education
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-50">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {education.institution} · {education.location}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-slate-200">
                  {education.period}
                </span>
                <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                  GPA: {education.gpa}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-300">
                <span className="font-semibold text-slate-100">Capstone Project:</span>{" "}
                {education.capstone}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {education.coursework.map((c) => (
                  <span key={c} className="pill-tag">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-card p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-sky-400">
                <Award className="h-5 w-5" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Certifications &amp; Training
                </span>
              </div>
              <ul className="mt-4 space-y-3.5">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-semibold text-slate-100">{cert.title}</p>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      {cert.issuer} · {cert.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HIRING CTA SECTION ==================== */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-slate-900/90 via-obsidian-900 to-emerald-950/30 p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="section-kicker">Ready to Contribute From Day One</p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                  Hiring for a Full-Stack, Backend, or AI-Enabled Engineering Team in Jordan?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  I bring end-to-end production software ownership across Laravel, Nuxt 3, Next.js,
                  Python, and Docker CI/CD — paired with hands-on corporate IT, ZKTeco, NVR/DVR, and
                  networking fluency. Let&apos;s connect.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5">
                <a href={`mailto:${siteConfig.email}`} className="btn-primary w-full justify-between">
                  <span className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {siteConfig.email}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={siteConfig.phoneHref} className="btn-secondary w-full justify-between">
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-emerald-400" />
                    {siteConfig.phoneDisplay}
                  </span>
                  <span className="font-mono text-xs text-slate-400">Call / WhatsApp</span>
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={withBasePath(siteConfig.cvPdfPath)}
                    download
                    className="btn-secondary py-2.5 text-xs"
                  >
                    <Download className="h-3.5 w-3.5 text-emerald-400" />
                    CV (PDF)
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary py-2.5 text-xs"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 text-sky-400" />
                    LinkedIn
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
