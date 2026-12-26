import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Interactive Live Demos — Ammar Al-Saadi",
  description:
    "Explore zero-login interactive live UIs across all 6 production software systems by Ammar Al-Saadi.",
};

export default function DemosHubPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="container-main">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-brand-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="mt-6 max-w-2xl">
          <p className="section-eyebrow">Zero Login Required · 6 Applications</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
            Interactive Live Demos
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Click directly into the working interfaces of all six systems — clean sample data,
            instant browser preview, and full source code on GitHub.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
