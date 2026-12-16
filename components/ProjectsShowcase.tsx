"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project, ProjectCategory } from "@/lib/projects";

type FilterValue = "Flagship" | "All" | ProjectCategory;

const filters: FilterValue[] = [
  "Flagship",
  "All",
  "E-Commerce",
  "Enterprise & ERP",
  "AI & Vision",
  "Systems & CCTV",
];

interface ProjectsShowcaseProps {
  projects: Project[];
  defaultFilter?: FilterValue;
}

export default function ProjectsShowcase({
  projects,
  defaultFilter = "Flagship",
}: ProjectsShowcaseProps) {
  const [active, setActive] = useState<FilterValue>(defaultFilter);

  const visible = projects.filter((p) => {
    if (active === "All") return true;
    if (active === "Flagship") return p.featured;
    return p.category === active;
  });

  function countFor(filter: FilterValue): number {
    if (filter === "All") return projects.length;
    if (filter === "Flagship") return projects.filter((p) => p.featured).length;
    return projects.filter((p) => p.category === filter).length;
  }

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter projects by engineering domain"
      >
        {filters.map((f) => {
          const isSelected = active === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(f)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                isSelected
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]"
                  : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white"
              }`}
            >
              <span>{f}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  isSelected ? "bg-emerald-500/20 text-emerald-200" : "bg-slate-800 text-slate-400"
                }`}
              >
                {countFor(f)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
