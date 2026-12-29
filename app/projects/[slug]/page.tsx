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
    title: `${project.title} — Architecture & Case Study | Ammar Al-Saadi`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;
  const demoHref = withBasePath(project.liveDemoUrl);

  return (
    <div className="py-12 sm:py-16">
      <div className="container-main max-w-4xl">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-brand-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Selected Work
        </Link>

        <header className="mt-6 border-b border-rule pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {project.category}
            </span>
            <span className="text-xs font-semibold text-ink-muted tabular-nums">
              {project.year}
            </span>
            <span className="text-xs text-ink-muted">·</span>
            <span className="text-xs font-semibold text-ink-secondary">
              {project.headlineMetric}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-base font-medium text-ink-secondary">{project.subtitle}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={demoHref} className="btn-primary text-xs">
              Open Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs"
            >
              Source on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </header>

        {/* Interface Preview */}
        <section className="mt-10 space-y-6">
          <a
            href={demoHref}
            className="surface-card block overflow-hidden hover:border-brand-700/40 hover:shadow-card-hover"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(project.screenshot)}
              alt={`${project.title} live interface`}
              className="w-full object-cover object-top"
            />
          </a>

          {project.gallery && project.gallery.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((shot) => (
                <figure key={shot.src} className="surface-card overflow-hidden">
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-rule bg-paper-subtle">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(shot.src)}
                      alt={shot.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* System Architecture */}
        <section className="mt-10">
          <ArchitectureDiagram architecture={project.architecture} />
        </section>

        {/* Problem & Solution */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="surface-card p-6">
            <p className="section-eyebrow">01 · Problem</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.problem}</p>
          </div>
          <div className="surface-card p-6">
            <p className="section-eyebrow">02 · Solution</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.solution}</p>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="surface-card mt-6 p-6 sm:p-8">
          <p className="section-eyebrow">03 · Engineering Highlights</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Trade-Offs */}
        <section className="mt-6">
          <p className="section-eyebrow mb-4">04 · Architectural Decisions</p>
          <div className="space-y-4">
            {project.tradeoffs.map((t) => (
              <div key={t.decision} className="surface-card p-6">
                <p className="text-sm font-bold text-ink">{t.decision}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{t.rationale}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="mt-10 border-t border-rule pt-8">
          <p className="section-eyebrow">Technology Stack</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="pill-tag">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next */}
        <nav
          className="mt-10 grid grid-cols-1 gap-4 border-t border-rule pt-8 sm:grid-cols-2"
          aria-label="Adjacent case studies"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="surface-card flex flex-col p-5 hover:border-brand-700/40"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </span>
              <span className="mt-1 text-base font-bold text-ink">{prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="surface-card flex flex-col items-end p-5 text-right hover:border-brand-700/40"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 text-base font-bold text-ink">{nextProject.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
