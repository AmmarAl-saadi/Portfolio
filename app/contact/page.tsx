import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import CopyButton from "@/components/CopyButton";
import { siteConfig, withBasePath } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Contact — Ammar Al-Saadi",
  description: "Direct contact information for Ammar Al-Saadi in Amman, Jordan.",
};

export default function ContactPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="container-editorial max-w-3xl">
        <p className="section-label">Contact</p>
        <h1 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          Get in touch.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Available for full-time software engineering, full-stack, and backend roles in Amman,
          Jordan (on-site, hybrid, or remote).
        </p>

        <div className="mt-10 divide-y divide-rule border-y border-rule">
          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 block text-base font-medium text-ink hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
            <CopyButton value={siteConfig.email} label="Copy email" />
          </div>

          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted">Phone &amp; WhatsApp</p>
              <a
                href={siteConfig.phoneHref}
                className="mt-1 block text-base font-medium text-ink hover:underline"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="link-editorial font-mono text-xs text-ink"
              >
                WhatsApp ↗
              </a>
              <CopyButton value={siteConfig.phoneDisplay} label="Copy number" />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted">LinkedIn</p>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-base font-medium text-ink hover:underline"
              >
                {siteConfig.linkedinHandle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase text-ink-muted">GitHub</p>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-base font-medium text-ink hover:underline"
              >
                {siteConfig.githubHandle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-muted">{siteConfig.location} · GMT+3</p>
          <a href={withBasePath(siteConfig.cvPdfPath)} download className="btn-ink text-xs">
            <Download className="h-3.5 w-3.5" />
            Download CV (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}
