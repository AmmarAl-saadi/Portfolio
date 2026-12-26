"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { siteConfig, withBasePath } from "@/lib/projects";

const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/demos", label: "Demos" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule/80 bg-paper/90 backdrop-blur-md">
      <div className="container-main flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-700 text-xs font-extrabold tracking-tight text-paper transition-colors group-hover:bg-brand-800">
            AA
          </span>
          <span className="text-[15px] font-bold tracking-tight text-ink">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => {
              const isActive =
                item.href === "/demos" && pathname?.startsWith("/demos");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "font-semibold text-brand-700"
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
            className="btn-primary px-4 py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-white text-ink md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-rule bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-paper-subtle"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 border-t border-rule pt-3">
            <a
              href={withBasePath(siteConfig.cvPdfPath)}
              download
              className="btn-primary w-full py-2.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
