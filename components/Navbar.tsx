"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { siteConfig, withBasePath } from "@/lib/projects";

const navItems = [
  { href: "/projects", label: "Work" },
  { href: "/demos", label: "Demos" },
  { href: "/#experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="container-editorial flex h-16 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2.5">
          <span className="font-serif text-lg font-medium tracking-tight text-ink">
            {siteConfig.name}
          </span>
          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            / Software Engineer
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                item.href !== "/" &&
                !item.href.startsWith("/#") &&
                pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors ${
                    isActive
                      ? "font-medium text-ink underline decoration-ink underline-offset-8"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href={withBasePath(siteConfig.cvPdfPath)}
            download
            className="btn-ink py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            CV (PDF)
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rule text-ink md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-rule bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col divide-y divide-rule">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 pt-2">
            <a
              href={withBasePath(siteConfig.cvPdfPath)}
              download
              className="btn-ink w-full text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV (PDF)
            </a>
            <div className="flex justify-center gap-6 pt-2 text-xs text-ink-muted">
              <a href={siteConfig.github} target="_blank" rel="noreferrer" className="link-editorial">
                GitHub
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="link-editorial">
                LinkedIn
              </a>
              <a href={`mailto:${siteConfig.email}`} className="link-editorial">
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
