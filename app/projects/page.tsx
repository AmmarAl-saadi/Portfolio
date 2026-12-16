import type { Metadata } from "next";
import { Terminal } from "lucide-react";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Production Systems & Live Demos — Ammar Al-Saadi",
  description:
    "Catalog of 8 verified production platforms, enterprise ERP/financial systems, on-premise computer vision appliances, and CCTV streaming systems engineered by Ammar Al-Saadi.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-architectural py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="section-kicker">
            <Terminal className="h-3.5 w-3.5" />
            Complete Engineering Portfolio ({projects.length} Systems)
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Systems Built for Real Operations
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Filter by engineering domain to inspect production e-commerce platforms, Arabic ERP and
            financial software, edge computer-vision appliances, and Windows CCTV/RTSP streaming
            utilities — each backed by live sites or interactive browser demos.
          </p>
        </div>

        <ProjectsShowcase projects={projects} defaultFilter="All" />
      </div>
    </div>
  );
}
