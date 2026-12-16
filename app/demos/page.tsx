import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play, ShieldCheck, Terminal } from "lucide-react";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Live Websites & Zero-Login Interactive Demos — Ammar Al-Saadi",
  description:
    "Explore dctechshop.com live and launch 7 zero-login interactive browser demos engineered by Ammar Al-Saadi.",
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
            Public Store + Zero-Login Interactive Sandboxes
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Try Every System Instantly — No Sign-In Needed
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Browse the public e-commerce platform (<strong className="text-slate-100">dctechshop.com</strong>)
            directly, or open any of the <strong className="text-slate-100">7 zero-login interactive sandboxes</strong>{" "}
            running purely on safe sample data with full functionality and zero private company data.
          </p>
        </div>

        {/* Live Public E-Commerce */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-slate-50">
            Live Public E-Commerce Website
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-5">
            {liveSites.map((p) => (
              <div
                key={p.slug}
                className="surface-card-hover flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center"
              >
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Public Production Storefront
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-50">{p.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.summary}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary py-2.5 text-xs"
                  >
                    Open dctechshop.com
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <Link href={`/projects/${p.slug}`} className="btn-secondary py-2.5 text-xs">
                    Architecture →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Zero-Login Interactive Sandboxes */}
        <section className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-slate-50">
              Zero-Login Interactive Demos ({interactiveDemos.length} Systems)
            </h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              Sample Data Only · © Ammar Al-Saadi
            </span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {interactiveDemos.map((p) => (
              <div key={p.slug} className="surface-card-hover flex flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                    <Play className="h-3 w-3" />
                    No Login Required
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-50">{p.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{p.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                  <Link href={p.demoPath!} className="btn-primary py-2 text-xs">
                    Open Interactive Demo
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
