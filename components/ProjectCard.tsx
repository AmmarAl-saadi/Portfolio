import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { withBasePath, type Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const demoHref = withBasePath(project.liveDemoUrl);

  return (
    <article className="surface-card group flex flex-col overflow-hidden hover:border-brand-700/40 hover:shadow-card-hover">
      {/* Clean 16:10 Screenshot Frame */}
      <a
        href={demoHref}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-rule bg-paper-subtle"
        aria-label={`Open ${project.title} interactive live demo`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(project.screenshot)}
          alt={`${project.title} live interface`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
        />
        <span className="absolute right-3 top-3 rounded-full border border-rule/80 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand-700 shadow-sm backdrop-blur-sm">
          {project.category}
        </span>
      </a>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <Link href={`/projects/${project.slug}`}>
              <h3 className="text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-brand-700">
                {project.title}
              </h3>
            </Link>
            <span className="shrink-0 text-xs font-medium text-ink-muted tabular-nums">
              {project.year}
            </span>
          </div>

          <p className="mt-1 text-xs font-semibold text-brand-700/90">
            {project.headlineMetric}
          </p>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span key={tech} className="pill-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Clean Action Row */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-rule pt-4">
          <div className="flex items-center gap-2">
            <a href={demoHref} className="btn-primary px-3.5 py-2 text-xs">
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href={`/projects/${project.slug}`}
              className="btn-secondary px-3.5 py-2 text-xs"
            >
              Details
            </Link>
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted transition-colors hover:text-brand-700"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
