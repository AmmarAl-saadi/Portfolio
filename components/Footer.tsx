import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import MonogramMark from "@/components/MonogramMark";
import { siteConfig, withBasePath } from "@/lib/projects";

export default function Footer() {
  return (
    <footer className="no-print border-t border-slate-800/80 bg-obsidian-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <MonogramMark size="sm" />
              <div>
                <p className="font-display text-sm font-bold text-slate-50">{siteConfig.name}</p>
                <p className="font-mono text-xs text-slate-400">
                  {siteConfig.roleTitle} · {siteConfig.positioning}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Engineering reliable full-stack platforms, Arabic enterprise &amp; ERP systems,
              on-premise AI appliances, and resilient IT infrastructure.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {siteConfig.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/projects" className="hover:text-emerald-300">
                  Production Systems
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-emerald-300">
                  Interactive Resume
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-emerald-300">
                  Engineering Profile
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-emerald-300">
                  Contact &amp; Availability
                </Link>
              </li>
              <li>
                <a
                  href={withBasePath(siteConfig.cvPdfPath)}
                  download
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                >
                  Download CV (PDF)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Direct Contact
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4 text-slate-500" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-emerald-300"
                >
                  <Phone className="h-4 w-4 text-slate-500" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-emerald-300"
                >
                  <LinkedInIcon className="h-4 w-4 text-slate-500" />
                  {siteConfig.linkedinHandle}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-emerald-300"
                >
                  <GitHubIcon className="h-4 w-4 text-slate-500" />
                  {siteConfig.githubHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Engineered with Next.js &amp; TypeScript.</p>
          <p className="font-mono">Amman, Jordan · Built for clarity &amp; speed</p>
        </div>
      </div>
    </footer>
  );
}
