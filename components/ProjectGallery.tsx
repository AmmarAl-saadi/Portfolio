"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { withBasePath, type ProjectScreenshot } from "@/lib/projects";

interface ProjectGalleryProps {
  title: string;
  mainScreenshot: string;
  mainCaption?: string;
  gallery?: ProjectScreenshot[];
}

export default function ProjectGallery({
  title,
  mainScreenshot,
  mainCaption,
  gallery = [],
}: ProjectGalleryProps) {
  const allSlides: ProjectScreenshot[] = [
    {
      src: mainScreenshot,
      alt: `${title} — Main Interface`,
      caption: mainCaption || `${title} — Main application dashboard & primary workflow.`,
    },
    ...gallery,
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + allSlides.length) % allSlides.length));
  }, [allSlides.length]);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % allSlides.length));
  }, [allSlides.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  return (
    <>
      <div className="space-y-4">
        {/* Main Hero Image (Clickable) */}
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="surface-card group relative block w-full overflow-hidden text-left transition-all hover:border-brand-700/40 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-brand-700/40"
          aria-label={`Enlarge ${title} main screenshot`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(allSlides[0].src)}
              alt={allSlides[0].alt}
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            />
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/70 px-3 py-1.5 text-[11px] font-semibold text-white opacity-90 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
              Click to enlarge
            </span>
          </div>
          {allSlides[0].caption && (
            <div className="border-t border-rule px-4 py-3 text-xs font-medium text-ink-secondary">
              {allSlides[0].caption}
            </div>
          )}
        </button>

        {/* 4 Sub Images Grid (Clickable) */}
        {gallery.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIndex(idx + 1)}
                className="surface-card group flex flex-col overflow-hidden text-left transition-all hover:border-brand-700/40 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-brand-700/40"
                aria-label={`Enlarge screenshot: ${shot.alt}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-rule bg-paper-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(shot.src)}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="line-clamp-2 px-3 py-2.5 text-[11px] leading-relaxed text-ink-secondary">
                  {shot.caption}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot viewer`}
          onClick={close}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close image viewer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Counter */}
          <div className="absolute left-4 top-4 z-10 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white tabular-nums backdrop-blur-sm">
            {activeIndex + 1} / {allSlides.length}
          </div>

          {/* Prev Arrow */}
          {allSlides.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white/20 sm:left-6"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Active Image Container */}
          <div
            className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(allSlides[activeIndex].src)}
              alt={allSlides[activeIndex].alt}
              className="max-h-[78vh] w-auto max-w-full rounded-xl border border-white/15 bg-white object-contain shadow-2xl"
            />
            <p className="max-w-3xl text-center text-xs font-medium leading-relaxed text-white/90 sm:text-sm">
              {allSlides[activeIndex].caption}
            </p>
          </div>

          {/* Next Arrow */}
          {allSlides.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white/20 sm:right-6"
              aria-label="Next screenshot"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
