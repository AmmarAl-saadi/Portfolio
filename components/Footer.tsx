import Link from "next/link";
import { siteConfig, withBasePath } from "@/lib/projects";

export default function Footer() {
  return (
    <footer className="no-print border-t border-rule bg-paper">
      <div className="container-editorial py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-lg font-medium text-ink">{siteConfig.name}</p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              Full-Stack Software Engineer · {siteConfig.location}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-secondary">
              Production web platforms, Arabic financial &amp; ERP systems, on-premise computer
              vision, and enterprise IT infrastructure.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="section-label">Index</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/projects" className="hover:text-ink">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/demos" className="hover:text-ink">
                  Interactive Demos
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-ink">
                  Resume
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink">
                  About
                </Link>
              </li>
              <li>
                <a
                  href={withBasePath(siteConfig.cvPdfPath)}
                  download
                  className="link-editorial font-medium text-ink"
                >
                  Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="section-label">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-ink">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-ink">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:text-ink">
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-rule pt-6 font-mono text-[11px] text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Amman, Jordan</p>
        </div>
      </div>
    </footer>
  );
}
