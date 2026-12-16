import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Live Store & Interactive Demos — Ammar Al-Saadi",
  description:
    "Browse dctechshop.com live and open 7 zero-login interactive browser sandboxes built by Ammar Al-Saadi.",
};

export default function DemosHubPage() {
  const liveSites = projects.filter((p) => p.liveUrl);
  const interactiveDemos = projects.filter((p) => p.demoPath);

  return (
    <div className="py-14 sm:py-20">
      <div className="container-editorial">
        <div className="max-w-2xl">
          <p className="section-label">Live Previews · No Login Required</p>
          <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
            Try every project online.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Visit the public e-commerce platform (<strong className="text-ink">dctechshop.com</strong>)
            directly, or launch any of the 7 zero-login interactive browser sandboxes below using
            safe sample data only.
          </p>
        </div>

        {/* Live Store */}
        <section className="mt-12">
          <p className="section-label border-b border-rule pb-3">Public Production Storefront</p>
          <div className="divide-y divide-rule border-b border-rule">
            {liveSites.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center"
              >
                <div className="max-w-xl">
                  <h2 className="font-serif text-2xl font-normal text-ink">{p.title}</h2>
                  <p className="mt-1 text-sm text-ink-secondary">{p.summary}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-3">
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
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Zero-Login Interactive Sandboxes */}
        <section className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
            <p className="section-label">
              Zero-Login Interactive Sandboxes ({interactiveDemos.length})
            </p>
            <span className="font-mono text-[11px] text-ink-muted">
              Sample Data Only · © Ammar Al-Saadi
            </span>
          </div>

          <div className="divide-y divide-rule border-b border-rule">
            {interactiveDemos.map((p, idx) => (
              <div
                key={p.slug}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center"
              >
                <div className="font-mono text-xs text-ink-muted md:col-span-1">
                  0{idx + 1}
                </div>
                <div className="md:col-span-7">
                  <h2 className="font-serif text-2xl font-normal text-ink">{p.title}</h2>
                  <p className="mt-1 text-sm text-ink-secondary">{p.summary}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
                  <Link href={p.demoPath!} className="btn-ink text-xs">
                    Open Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href={`/projects/${p.slug}`} className="btn-outline text-xs">
                    Architecture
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
