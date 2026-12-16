import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play, Terminal } from "lucide-react";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Live Websites & Interactive Demos — Ammar Al-Saadi",
  description:
    "Explore live production websites and interactive browser sandboxes built by Ammar Al-Saadi.",
};

export default function DemosHubPage() {
  const liveSites = projects.filter((p) => p.liveUrl);
  const interactiveDemos = projects.filter((p) => p.demoPath);

  return (
    <div className="bg-architectural py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="section-kicker">
            <Terminal className="h-3.5 w-3.5" />
            Live Production &amp; Interactive Sandboxes
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            See Every Project Running Online
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Inspect live production DCTech platforms directly in your browser, or launch
            interactive front-end sandboxes simulating my on-premise biometric, banking, and CCTV
            streaming systems.
          </p>
        </div>

        {/* Live Production Sites */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-slate-50">
            Live Production Websites (DCTech)
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {liveSites.map((p) => (
              <div key={p.slug} className="surface-card-hover flex flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live Online
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-50">{p.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary py-2 text-xs"
                  >
                    Open Live Site
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="font-mono text-xs text-slate-400 hover:text-emerald-300"
                  >
                    Case Study →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Sandboxes */}
        <section className="mt-14">
          <h2 className="font-display text-xl font-bold text-slate-50">
            Interactive Browser Sandboxes (On-Premise &amp; Desktop Systems)
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {interactiveDemos.map((p) => (
              <div key={p.slug} className="surface-card-hover flex flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                    <Play className="h-3 w-3" />
                    Interactive Sandbox
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-50">{p.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                  <Link href={p.demoPath!} className="btn-primary py-2 text-xs">
                    Launch Interactive Demo
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="font-mono text-xs text-slate-400 hover:text-emerald-300"
                  >
                    Architecture →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
