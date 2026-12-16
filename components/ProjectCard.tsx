import Link from "next/link";
import { ArrowRight, ExternalLink, Lock, Play } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import type { Project, ProjectStatus } from "@/lib/projects";

const statusBadge: Record<ProjectStatus, string> = {
  "Live Production": "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
  "Live Interactive Demo": "border-sky-500/35 bg-sky-500/10 text-sky-300",
  "Open Source": "border-indigo-500/35 bg-indigo-500/10 text-indigo-300",
};

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="surface-card-hover group flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusBadge[project.status]}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.status}
          </span>
          <span className="font-mono text-[11px] text-slate-400">{project.year}</span>
        </div>

        <div className="mt-4">
          <Link href={`/projects/${project.slug}`} className="block">
            <h3 className="font-display text-lg font-bold tracking-tight text-slate-50 transition-colors group-hover:text-emerald-300 sm:text-xl">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>
        </div>

        <div className="mt-3 inline-flex items-center rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
          {project.headlineMetric}
        </div>

        <div className="mt-4">
          <ArchitectureDiagram architecture={project.architecture} compact />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span key={tech} className="pill-tag">
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="pill-tag text-slate-400">+{project.stack.length - 6}</span>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
        >
          Architecture Case Study
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              Live
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {project.demoPath && (
            <Link
              href={project.demoPath}
              className="inline-flex items-center gap-1 rounded-lg border border-sky-500/35 bg-sky-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-sky-300 transition-colors hover:bg-sky-500/20"
            >
              <Play className="h-3 w-3" />
              Demo
            </Link>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          {!project.liveUrl && !project.demoPath && !project.githubUrl && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
              <Lock className="h-3 w-3" />
              Private
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
