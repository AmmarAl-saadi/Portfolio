import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Lock,
  Play,
  ShieldCheck,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { getProjectBySlug, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found — Ammar Al-Saadi" };
  return {
    title: `${project.title} — Architecture Case Study | Ammar Al-Saadi`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;

  return (
    <div className="bg-architectural py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-400 transition-colors hover:text-emerald-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Systems
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-slate-800/80 pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
              {project.status}
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300">
              {project.category}
            </span>
            <span className="font-mono text-xs text-slate-400">{project.year}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-slate-300">{project.subtitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="rounded-lg border border-emerald-500/30 bg-slate-950/90 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-300">
              {project.headlineMetric}
            </span>
            <span className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300">
              Role: {project.role}
            </span>
          </div>

          {/* Action bar */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary py-2.5 text-xs"
              >
                Visit Live Production Site
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.demoPath && (
              <Link href={project.demoPath} className="btn-primary py-2.5 text-xs">
                <Play className="h-3.5 w-3.5" />
                Launch Interactive Live Demo
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary py-2.5 text-xs"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Inspect Source on GitHub
              </a>
            )}
            {project.accessNote && (
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Lock className="h-3.5 w-3.5 text-slate-500" />
                {project.accessNote}
              </span>
            )}
          </div>
        </header>

        {/* Architecture Blueprint */}
        <section className="mt-8" aria-labelledby="arch-heading">
          <h2 id="arch-heading" className="sr-only">
            System Architecture
          </h2>
          <ArchitectureDiagram architecture={project.architecture} />
        </section>

        {/* Problem & Solution Split */}
        <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="surface-card p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
              01 · Business &amp; Operational Constraint
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.problem}</p>
          </div>
          <div className="surface-card p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
              02 · Engineered Solution
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.solution}</p>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="surface-card mt-8 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-50">
              Key Engineering Deliverables
            </h2>
          </div>
          <ul className="mt-5 space-y-3.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Architectural Decisions & Trade-offs */}
        <section className="surface-card mt-8 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sky-400">
            <GitBranch className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-50">
              Architectural Decisions &amp; Trade-Offs
            </h2>
          </div>
          <div className="mt-5 space-y-4">
            {project.tradeoffs.map((t) => (
              <div
                key={t.decision}
                className="rounded-xl border border-slate-800/90 bg-obsidian-950/70 p-4 sm:p-5"
              >
                <p className="font-display text-sm font-bold text-slate-100">{t.decision}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t.rationale}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="surface-card mt-8 p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-slate-50">Technology Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 font-mono text-xs font-medium text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2"
          aria-label="Adjacent case studies"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="surface-card-hover flex flex-col p-5"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                <ArrowLeft className="h-3 w-3" />
                Previous System
              </span>
              <span className="mt-1 font-display text-base font-bold text-slate-100">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="surface-card-hover flex flex-col items-end p-5 text-right"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                Next System
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="mt-1 font-display text-base font-bold text-slate-100">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
