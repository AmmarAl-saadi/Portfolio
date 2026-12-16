import type { Metadata } from "next";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Selected Work — Ammar Al-Saadi",
  description:
    "Catalog of 8 verified software engineering systems, live e-commerce, and zero-login interactive demos built by Ammar Al-Saadi.",
};

export default function ProjectsPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="container-editorial">
        <div className="mb-10 max-w-2xl">
          <p className="section-label">Work Index · {projects.length} Systems</p>
          <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            Selected Works
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Every system below includes a full technical case study, clean GitHub repository, and
            either a public storefront or a zero-login browser demo.
          </p>
        </div>

        <ProjectsShowcase projects={projects} defaultFilter="All" />
      </div>
    </div>
  );
}
