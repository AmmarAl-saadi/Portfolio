import Link from "next/link";
import { siteConfig, withBasePath } from "@/lib/projects";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper">
      <div className="container-main flex flex-col items-center justify-between gap-4 py-8 text-xs text-ink-muted sm:flex-row">
        <p className="font-medium text-ink-secondary">
          © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}
        </p>

        <div className="flex flex-wrap items-center gap-6 font-medium text-ink-secondary">
          <Link href="/demos" className="transition-colors hover:text-brand-700">
            Live Demos
          </Link>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-brand-700"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-brand-700"
          >
            LinkedIn
          </a>
          <a
            href={withBasePath(siteConfig.cvPdfPath)}
            download
            className="font-semibold text-brand-700 hover:text-brand-800"
          >
            CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}
