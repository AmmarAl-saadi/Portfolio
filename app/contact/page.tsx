import type { Metadata } from "next";
import {
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import CopyButton from "@/components/CopyButton";
import { siteConfig, withBasePath } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Contact — Ammar Al-Saadi",
  description:
    "Direct contact information for Ammar Al-Saadi — Full-Stack Software Engineer based in Amman, Jordan.",
};

export default function ContactPage() {
  return (
    <div className="bg-architectural py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-kicker">Direct Hiring &amp; Engineering Inquiries</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Let&apos;s Build Something High-Impact
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            Available for full-time Software Engineering, Backend, and Full-Stack opportunities in
            Amman, Jordan (on-site, hybrid, or remote). Reach out directly via email, phone,
            WhatsApp, or LinkedIn.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Email */}
          <div className="surface-card-hover p-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                <Mail className="h-5 w-5" />
              </div>
              <CopyButton value={siteConfig.email} label="Copy" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-slate-50">Email</h2>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-1 block font-mono text-sm text-emerald-300 hover:underline"
            >
              {siteConfig.email}
            </a>
            <p className="mt-2 text-xs text-slate-400">
              Fastest channel for interview invitations, technical assessments, and role specs.
            </p>
          </div>

          {/* Phone / WhatsApp */}
          <div className="surface-card-hover p-6">
            <div className="flex items-center justify-between">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                <Phone className="h-5 w-5" />
              </div>
              <CopyButton value={siteConfig.phoneDisplay} label="Copy" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-slate-50">
              Phone &amp; WhatsApp
            </h2>
            <a
              href={siteConfig.phoneHref}
              className="mt-1 block font-mono text-sm text-sky-300 hover:underline"
            >
              {siteConfig.phoneDisplay}
            </a>
            <div className="mt-3">
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 hover:text-emerald-300"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Open WhatsApp Chat
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            className="surface-card-hover block p-6"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                <LinkedInIcon className="h-5 w-5" />
              </div>
              <ExternalLink className="h-4 w-4 text-slate-500" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-slate-50">LinkedIn</h2>
            <p className="mt-1 font-mono text-sm text-indigo-300">{siteConfig.linkedinHandle}</p>
            <p className="mt-2 text-xs text-slate-400">
              Professional history, endorsements, and direct recruiter messaging.
            </p>
          </a>

          {/* GitHub */}
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="surface-card-hover block p-6"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/80 text-slate-200">
                <GitHubIcon className="h-5 w-5" />
              </div>
              <ExternalLink className="h-4 w-4 text-slate-500" />
            </div>
            <h2 className="mt-4 font-display text-base font-bold text-slate-50">GitHub</h2>
            <p className="mt-1 font-mono text-sm text-slate-200">{siteConfig.githubHandle}</p>
            <p className="mt-2 text-xs text-slate-400">
              Open-source repositories, commit history, and engineering builds.
            </p>
          </a>
        </div>

        {/* Location + CV Banner */}
        <div className="surface-card mt-8 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-sm font-semibold text-slate-100">{siteConfig.location}</p>
              <p className="text-xs text-slate-400">
                GMT+3 · Ready for on-site Amman teams, hybrid schedules, or remote engineering
              </p>
            </div>
          </div>
          <a
            href={withBasePath(siteConfig.cvPdfPath)}
            download
            className="btn-primary py-2.5 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            Download Full CV (PDF)
          </a>
        </div>
      </div>
    </div>
  );
}
