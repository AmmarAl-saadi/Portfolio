import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { getProjectBySlug, projects, withBasePath } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Not Found — Ammar Al-Saadi" };
  return {
    title: `${project.title} — Case Study | Ammar Al-Saadi`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;
  const previewHref = project.liveUrl
    ? project.liveUrl
    : project.liveDemoUrl
      ? withBasePath(project.liveDemoUrl)
      : undefined;

  return (
    <div className="py-12 sm:py-16">
      <div className="container-editorial max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Selected Works
        </Link>

        <header className="mt-6 border-b border-rule pb-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-muted">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.demoBadge || project.headlineMetric}</span>
          </div>

          <h1 className="mt-3 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-base text-ink-secondary">{project.subtitle}</p>
          <p className="mt-1 font-mono text-xs text-ink-muted">Role: {project.role}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ink text-xs"
              >
                Open Live Production Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a href={withBasePath(project.liveDemoUrl)} className="btn-ink text-xs">
                Open Live Frontend UI (No Login)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline text-xs"
              >
                View Source on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Real Built Interface Showcase */}
        <section className="mt-10 border-b border-rule pb-10">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <p className="section-label">Real Application Interface</p>
            {previewHref && (
              <a
                href={previewHref}
                target={project.liveUrl ? "_blank" : undefined}
                rel={project.liveUrl ? "noreferrer" : undefined}
                className="link-editorial inline-flex items-center gap-1 font-mono text-xs text-ink"
              >
                Launch full multi-page UI
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="overflow-hidden border border-rule bg-paper-subtle">
            <div className="flex items-center justify-between border-b border-rule bg-paper px-3.5 py-2 font-mono text-[11px] text-ink-muted">
              <span>{project.title}</span>
              <span>{project.demoBadge || project.headlineMetric}</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(project.screenshot)}
              alt={`${project.title} real production user interface`}
              className="w-full object-cover object-top"
            />
          </div>

          {project.secondaryScreenshot && (
            <div className="mt-5 overflow-hidden border border-rule bg-paper-subtle">
              <div className="border-b border-rule bg-paper px-3.5 py-2 font-mono text-[11px] text-ink-muted">
                {project.secondaryScreenshot.caption}
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(project.secondaryScreenshot.src)}
                alt={project.secondaryScreenshot.caption}
                className="w-full object-cover object-top"
              />
            </div>
          )}
        </section>

        {/* System Architecture */}
        <section className="mt-10">
          <ArchitectureDiagram architecture={project.architecture} />
        </section>

        {/* Problem & Solution */}
        <section className="mt-10 grid grid-cols-1 gap-8 border-b border-rule pb-10 md:grid-cols-2">
          <div>
            <p className="section-label">01 · Problem</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.problem}</p>
          </div>
          <div>
            <p className="section-label">02 · Engineered Solution</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.solution}</p>
          </div>
        </section>

        {/* Deliverables */}
        <section className="mt-10 border-b border-rule pb-10">
          <p className="section-label">03 · Key Deliverables</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Trade-Offs */}
        <section className="mt-10 border-b border-rule pb-10">
          <p className="section-label">04 · Architectural Decisions &amp; Trade-Offs</p>
          <div className="mt-5 space-y-5">
            {project.tradeoffs.map((t) => (
              <div key={t.decision} className="panel-muted p-5">
                <p className="text-sm font-semibold text-ink">{t.decision}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{t.rationale}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="mt-10 border-b border-rule pb-10">
          <p className="section-label">05 · Technology Stack</p>
          <p className="mt-3 font-mono text-xs leading-loose text-ink-secondary">
            {project.stack.join("  ·  ")}
          </p>
        </section>

        {/* Prev / Next */}
        <nav
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
          aria-label="Adjacent case studies"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="panel-flat flex flex-col p-5 transition-colors hover:border-ink"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                <ArrowLeft className="h-3 w-3" />
                Previous
              </span>
              <span className="mt-1 font-serif text-lg text-ink">{prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="panel-flat flex flex-col items-end p-5 text-right transition-colors hover:border-ink"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                Next
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="mt-1 font-serif text-lg text-ink">{nextProject.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
