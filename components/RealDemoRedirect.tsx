"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { withBasePath } from "@/lib/projects";

interface RealDemoRedirectProps {
  title: string;
  targetPath: string;
  caseStudySlug: string;
}

export default function RealDemoRedirect({
  title,
  targetPath,
  caseStudySlug,
}: RealDemoRedirectProps) {
  const fullTarget = withBasePath(targetPath);

  useEffect(() => {
    window.location.replace(fullTarget);
  }, [fullTarget]);

  return (
    <div className="py-20">
      <div className="container-editorial max-w-xl">
        <p className="section-label">Opening Real Application UI</p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-ink">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Redirecting you to the exported multi-page frontend UI (zero login required, clean sample
          data only).
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={fullTarget} className="btn-ink text-xs">
            Open {title} Live UI
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link href={`/projects/${caseStudySlug}`} className="btn-outline text-xs">
            Back to Case Study
          </Link>
        </div>
      </div>
    </div>
  );
}
