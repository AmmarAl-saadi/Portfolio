import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { withBasePath, type Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const num = String(index + 1).padStart(2, "0");
  const primaryHref = project.liveUrl
    ? project.liveUrl
    : project.liveDemoUrl
      ? withBasePath(project.liveDemoUrl)
      : `/projects/${project.slug}`;
  const isExternalLive = Boolean(project.liveUrl);

  return (
    <article className="group py-8 transition-colors sm:py-10">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
        {/* Real UI Screenshot Preview */}
        <div className="md:col-span-5">
          <a
            href={primaryHref}
            target={isExternalLive ? "_blank" : undefined}
            rel={isExternalLive ? "noreferrer" : undefined}
            className="block overflow-hidden border border-rule bg-paper-subtle transition-colors hover:border-ink"
            aria-label={`Open ${project.title} live interface`}
          >
            <div className="flex items-center justify-between border-b border-rule bg-paper px-3 py-1.5 font-mono text-[10px] text-ink-muted">
              <span>
                {num} · {project.category}
              </span>
              <span className="truncate pl-2 text-ink-secondary">
                {project.demoBadge || project.headlineMetric}
              </span>
            </div>
            <div className="aspect-[16/10] w-full overflow-hidden bg-paper-subtle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(project.screenshot)}
                alt={`${project.title} real user interface`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>
          </a>
        </div>

        {/* Title, Summary, Stack & Direct Actions */}
        <div className="flex flex-col justify-between md:col-span-7 md:pl-2">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <Link href={`/projects/${project.slug}`} className="inline-block">
                <h3 className="font-serif text-2xl font-normal tracking-tight text-ink transition-all group-hover:underline group-hover:decoration-rule-strong group-hover:underline-offset-4 sm:text-[1.75rem]">
                  {project.title}
                </h3>
              </Link>
              <span className="font-mono text-[11px] text-ink-muted">{project.year}</span>
            </div>

            <p className="mt-1 text-xs font-medium text-ink-muted">{project.subtitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{project.summary}</p>
            <p className="mt-3 font-mono text-[11px] leading-relaxed text-ink-muted">
              {project.stack.slice(0, 7).join(" · ")}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ink px-3.5 py-2 text-xs"
              >
                Open Live Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={withBasePath(project.liveDemoUrl)}
                className="btn-ink px-3.5 py-2 text-xs"
              >
                Open Live UI
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <Link href={`/projects/${project.slug}`} className="btn-outline px-3.5 py-2 text-xs">
              Architecture &amp; Details
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link-editorial ml-1 font-mono text-xs text-ink-secondary hover:text-ink"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
