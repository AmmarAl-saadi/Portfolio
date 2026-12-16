import { ArrowRight } from "lucide-react";
import type { ProjectArchitecture } from "@/lib/projects";

interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
}

export default function ArchitectureDiagram({ architecture }: ArchitectureDiagramProps) {
  return (
    <div className="panel-flat p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-2 border-b border-rule pb-4 sm:flex-row sm:items-baseline">
        <div>
          <p className="section-label">System Architecture</p>
          <p className="mt-1 font-mono text-xs text-ink-secondary">{architecture.protocolNote}</p>
        </div>
        <p className="font-mono text-[11px] text-ink-muted">{architecture.deploymentModel}</p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
        {architecture.nodes.map((node, idx) => {
          const isLast = idx === architecture.nodes.length - 1;
          return (
            <div key={`${node.label}-${idx}`} className="flex items-stretch">
              <div className="flex w-full flex-col justify-between rounded-md border border-rule bg-paper p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  0{idx + 1} · {node.tier}
                </span>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-ink">{node.label}</p>
                  <p className="mt-1 font-mono text-[11px] leading-relaxed text-ink-muted">
                    {node.sublabel}
                  </p>
                </div>
              </div>
              {!isLast && (
                <div
                  className="hidden items-center justify-center px-1 text-ink-muted md:flex"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
