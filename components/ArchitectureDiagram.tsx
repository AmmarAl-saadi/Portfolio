import { ArrowRight, Cpu, Database, Globe, Layers } from "lucide-react";
import type { ArchNode, ProjectArchitecture } from "@/lib/projects";

interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
  compact?: boolean;
}

const tierStyles: Record<
  ArchNode["tier"],
  { border: string; badge: string; icon: typeof Globe; label: string }
> = {
  client: {
    border: "border-sky-500/30 bg-sky-950/25",
    badge: "text-sky-300",
    icon: Globe,
    label: "EDGE / UI",
  },
  core: {
    border: "border-emerald-500/35 bg-emerald-950/25",
    badge: "text-emerald-300",
    icon: Layers,
    label: "CORE API",
  },
  engine: {
    border: "border-indigo-500/35 bg-indigo-950/25",
    badge: "text-indigo-300",
    icon: Cpu,
    label: "ENGINE",
  },
  data: {
    border: "border-amber-500/30 bg-amber-950/20",
    badge: "text-amber-300",
    icon: Database,
    label: "STORAGE",
  },
};

export default function ArchitectureDiagram({
  architecture,
  compact = false,
}: ArchitectureDiagramProps) {
  if (compact) {
    return (
      <div className="rounded-xl border border-slate-800/90 bg-obsidian-950/90 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
            System Topology
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {architecture.nodes.map((node, idx) => {
            const style = tierStyles[node.tier];
            const Icon = style.icon;
            return (
              <div
                key={`${node.label}-${idx}`}
                className={`rounded-lg border px-2 py-2 ${style.border}`}
              >
                <div className="flex items-center gap-1">
                  <Icon className={`h-3 w-3 shrink-0 ${style.badge}`} />
                  <span className={`truncate font-mono text-[9px] font-semibold ${style.badge}`}>
                    {style.label}
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] font-semibold text-slate-100">
                  {node.label}
                </p>
                <p className="truncate font-mono text-[9px] text-slate-400">{node.sublabel}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-obsidian-950/90 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400">
            System Architecture Blueprint
          </p>
          <p className="mt-0.5 text-xs text-slate-400">{architecture.protocolNote}</p>
        </div>
        <span className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300">
          {architecture.deploymentModel}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        {architecture.nodes.map((node, idx) => {
          const style = tierStyles[node.tier];
          const Icon = style.icon;
          const isLast = idx === architecture.nodes.length - 1;
          return (
            <div key={`${node.label}-${idx}`} className="relative flex items-stretch">
              <div className={`flex w-full flex-col justify-between rounded-xl border p-4 ${style.border}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${style.badge}`}>
                    0{idx + 1} · {style.label}
                  </span>
                  <Icon className={`h-4 w-4 ${style.badge}`} />
                </div>
                <div className="mt-3">
                  <p className="font-display text-sm font-bold text-slate-50">{node.label}</p>
                  <p className="mt-1 font-mono text-xs text-slate-300/90">{node.sublabel}</p>
                </div>
              </div>
              {!isLast && (
                <div
                  className="pointer-events-none hidden items-center justify-center pl-1 text-slate-600 md:flex"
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
