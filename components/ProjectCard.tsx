import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="group py-7 transition-colors sm:py-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
        {/* Index & Category */}
        <div className="flex items-center justify-between md:col-span-2 md:block">
          <span className="font-mono text-xs text-ink-muted">{num}</span>
          <p className="font-mono text-[11px] text-ink-muted md:mt-1">{project.category}</p>
        </div>

        {/* Title, Summary & Plain Mono Stack */}
        <div className="md:col-span-7">
          <Link href={`/projects/${project.slug}`} className="inline-block">
            <h3 className="font-serif text-2xl font-normal tracking-tight text-ink transition-all group-hover:underline group-hover:decoration-rule-strong group-hover:underline-offset-4 sm:text-[1.7rem]">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1 text-xs font-medium text-ink-muted">{project.subtitle}</p>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary">
            {project.summary}
          </p>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
            {project.stack.slice(0, 6).join(" · ")}
          </p>
        </div>

        {/* Direct Actions */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 md:col-span-3 md:flex-col md:items-end md:justify-between md:pt-0">
          <span className="font-mono text-[11px] text-ink-muted">{project.headlineMetric}</span>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium md:mt-4 md:justify-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="link-editorial inline-flex items-center gap-0.5 text-ink"
              >
                Live Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.demoPath && (
              <Link
                href={project.demoPath}
                className="link-editorial inline-flex items-center gap-0.5 text-ink"
              >
                Try Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link-editorial text-ink-secondary hover:text-ink"
              >
                GitHub
              </a>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className="link-editorial text-ink-secondary hover:text-ink"
            >
              Case Study →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
