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
    <div className="py-24">
      <div className="container-main max-w-xl">
        <p className="section-eyebrow">Opening Live Demo</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Redirecting you to the interactive zero-login demo.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={fullTarget} className="btn-primary text-xs">
            Open {title}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link href={`/projects/${caseStudySlug}`} className="btn-secondary text-xs">
            View Architecture
          </Link>
        </div>
      </div>
    </div>
  );
}
