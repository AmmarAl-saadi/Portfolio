import { ArrowRight } from "lucide-react";
import type { ProjectArchitecture } from "@/lib/projects";

interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
}

export default function ArchitectureDiagram({ architecture }: ArchitectureDiagramProps) {
  return (
    <div className="surface-card p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-rule pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="section-eyebrow">System Architecture</p>
          <p className="mt-1 text-xs font-medium text-ink-secondary">
            {architecture.protocolNote}
          </p>
        </div>
        <span className="pill-tag self-start sm:self-auto">
          {architecture.deploymentModel}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
        {architecture.nodes.map((node, idx) => {
          const isLast = idx === architecture.nodes.length - 1;
          return (
            <div key={`${node.label}-${idx}`} className="flex items-stretch">
              <div className="flex w-full flex-col justify-between rounded-xl border border-rule bg-paper p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-700 tabular-nums">
                  0{idx + 1} · {node.tier}
                </span>
                <div className="mt-3">
                  <p className="text-sm font-bold text-ink">{node.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {node.sublabel}
                  </p>
                </div>
              </div>
              {!isLast && (
                <div
                  className="hidden items-center justify-center px-1.5 text-brand-700/60 md:flex"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
