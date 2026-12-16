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
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule pb-3"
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
              className={`pb-1 text-xs transition-colors ${
                isSelected
                  ? "border-b-2 border-ink font-semibold text-ink"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {f}{" "}
              <span className="font-mono text-[10px] text-ink-muted">({countFor(f)})</span>
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-rule border-b border-rule">
        {visible.map((project, idx) => (
          <ProjectCard key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </div>
  );
}
