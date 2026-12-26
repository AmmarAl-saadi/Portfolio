"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project, ProjectCategory } from "@/lib/projects";

type FilterValue = "All" | ProjectCategory;

const filters: FilterValue[] = [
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
  defaultFilter = "All",
}: ProjectsShowcaseProps) {
  const [active, setActive] = useState<FilterValue>(defaultFilter);

  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  function countFor(filter: FilterValue): number {
    if (filter === "All") return projects.length;
    return projects.filter((p) => p.category === filter).length;
  }

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter projects by domain"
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
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-brand-700 text-paper shadow-sm"
                  : "border border-rule bg-white text-ink-secondary hover:border-brand-700/40 hover:text-ink"
              }`}
            >
              {f}{" "}
              <span
                className={`ml-1 tabular-nums ${
                  isSelected ? "text-brand-100" : "text-ink-muted"
                }`}
              >
                {countFor(f)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
