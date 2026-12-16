import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, withBasePath } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Live Store & Real Frontend Previews — Ammar Al-Saadi",
  description:
    "Browse dctechshop.com live and explore 7 real multi-page frontend UIs exported directly from Ammar Al-Saadi's Laravel, FastAPI, and Python systems — zero login required.",
};

export default function DemosHubPage() {
  const liveSites = projects.filter((p) => p.liveUrl);
  const realUiDemos = projects.filter((p) => p.liveDemoUrl);

  return (
    <div className="py-14 sm:py-20">
      <div className="container-editorial">
        <div className="max-w-2xl">
          <p className="section-label">Real Interfaces · Zero Login Required</p>
          <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            Explore every real UI online.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Visit the live commercial storefront (<strong className="text-ink">dctechshop.com</strong>
            ) or click straight into the real exported multi-page frontends of all 7 software
            systems — rendered directly from their Laravel, FastAPI, and Python backends using clean
            sample data.
          </p>
        </div>

        {/* Live Store */}
        <section className="mt-12">
          <p className="section-label border-b border-rule pb-3">Public Production Storefront</p>
          <div className="divide-y divide-rule border-b border-rule">
            {liveSites.map((p) => (
              <div
                key={p.slug}
                className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-5">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block overflow-hidden border border-rule bg-paper-subtle transition-colors hover:border-ink"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={withBasePath(p.screenshot)}
                        alt={`${p.title} live storefront`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </a>
                </div>
                <div className="md:col-span-7 md:pl-2">
                  <span className="font-mono text-[11px] text-ink-muted">
                    {p.demoBadge || p.headlineMetric}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-normal text-ink">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ink text-xs"
                    >
                      Open dctechshop.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link href={`/projects/${p.slug}`} className="btn-outline text-xs">
                      Case Study
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-editorial ml-1 font-mono text-xs text-ink-secondary hover:text-ink"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Real Multi-Page Frontend UIs */}
        <section className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <p className="section-label">
              Exported Real Frontend UIs ({realUiDemos.length} Applications)
            </p>
            <span className="font-mono text-[11px] text-ink-muted">
              No Login Required · Sample Data Only · © 2026 Ammar Al-Saadi
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {realUiDemos.map((p, idx) => (
              <article
                key={p.slug}
                className="flex flex-col border border-rule bg-paper transition-colors hover:border-ink"
              >
                <a
                  href={withBasePath(p.liveDemoUrl!)}
                  className="block overflow-hidden border-b border-rule bg-paper-subtle"
                >
                  <div className="flex items-center justify-between border-b border-rule bg-paper px-3.5 py-2 font-mono text-[10px] text-ink-muted">
                    <span>0{idx + 1} · {p.category}</span>
                    <span className="text-ink-secondary">{p.demoBadge}</span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(p.screenshot)}
                      alt={`${p.title} real frontend interface`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </a>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="font-serif text-2xl font-normal text-ink">{p.title}</h2>
                    <p className="mt-1 text-xs font-medium text-ink-muted">{p.subtitle}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {p.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-rule pt-4">
                    <a href={withBasePath(p.liveDemoUrl!)} className="btn-ink px-3.5 py-2 text-xs">
                      Open Live UI
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <Link href={`/projects/${p.slug}`} className="btn-outline px-3.5 py-2 text-xs">
                      Architecture
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="link-editorial ml-auto font-mono text-xs text-ink-secondary hover:text-ink"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
