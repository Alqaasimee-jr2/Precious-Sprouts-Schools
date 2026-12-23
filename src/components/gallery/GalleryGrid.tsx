"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/gallery";

export interface GalleryGridProps {
  photos: GalleryPhoto[];
}

const CATEGORY_BADGE_MAP: Record<GalleryCategory, string> = {
  "Academics & Classrooms": "bg-primary-fixed text-primary border-primary/20",
  "Islamic & Spiritual Life": "bg-primary-deep text-gold-light border-gold/35",
  "Sports & Houses": "bg-[#FDF6E3] text-gold-text border-gold/45",
  "Vocational & Clubs": "bg-primary-fixed/80 text-sky-deep border-sky-deep/30",
  "Excursions & Heritage": "bg-sky-deep text-white border-sky-deep",
  "Events & Community": "bg-primary text-white border-primary",
};

export default function GalleryGrid({ photos }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const triggerElementRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const prevButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: photos.length };
    for (const photo of photos) {
      counts[photo.category] = (counts[photo.category] ?? 0) + 1;
    }
    return counts;
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "All") return photos;
    return photos.filter((photo) => photo.category === selectedCategory);
  }, [photos, selectedCategory]);

  const activePhoto =
    activeIndex !== null && activeIndex >= 0 && activeIndex < filteredPhotos.length
      ? filteredPhotos[activeIndex]
      : null;

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    triggerElementRef.current = triggerEl;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const triggerToRestore = triggerElementRef.current;
    if (triggerToRestore) {
      window.requestAnimationFrame(() => {
        triggerToRestore.focus();
      });
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return prev;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return prev;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  // Body scroll lock & initial focus inside modal
  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex]);

  // Keyboard navigation & focus trap while modal is open
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
        return;
      }
      if (event.key === "Tab") {
        const focusable = [
          closeButtonRef.current,
          prevButtonRef.current,
          nextButtonRef.current,
        ].filter((el): el is HTMLButtonElement => el !== null);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !focusable.includes(document.activeElement as HTMLButtonElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !focusable.includes(document.activeElement as HTMLButtonElement)
          ) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const handleCategorySelect = (category: "All" | GalleryCategory) => {
    setActiveIndex(null);
    setSelectedCategory(category);
  };

  return (
    <section className="section-pad mx-auto max-w-7xl">
      {/* Category Filter Toolbar */}
      <div className="glass rounded-3xl p-4 shadow-xs sm:rounded-[2rem] sm:p-6">
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Swipeable horizontal pill row on mobile, wrap on tablet+ */}
          <div
            role="group"
            aria-label="Filter campus photographs by category"
            className="flex items-center gap-2 overflow-x-auto pb-1.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  aria-pressed={isActive}
                  className={`btn-press inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-bold transition-all sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                    isActive
                      ? "border-primary bg-primary text-on-primary shadow-md shadow-primary/20"
                      : "border-outline-variant bg-surface-lowest text-on-surface-variant hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold sm:px-2 sm:text-[11px] ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-surface-low text-on-surface-variant"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-surface-low px-3.5 py-1.5 text-xs font-semibold text-on-surface-variant sm:px-4 sm:py-2 lg:self-center"
          >
            <Camera className="h-4 w-4 text-sky-deep" aria-hidden="true" />
            <span>
              Showing <strong className="text-primary">{filteredPhotos.length}</strong> campus
              photo{filteredPhotos.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </div>

      {/* Responsive Masonry Showcase of Campus Photos */}
      <div className="mt-8 columns-1 gap-4 space-y-4 sm:mt-10 sm:columns-2 sm:gap-5 sm:space-y-5 lg:columns-3">
        {filteredPhotos.map((photo, index) => {
          const badgeClass =
            CATEGORY_BADGE_MAP[photo.category] ??
            "bg-primary-fixed text-primary border-primary/20";

          return (
            <figure
              key={photo.id}
              className="break-inside-avoid overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-lowest shadow-xs transition-all duration-300 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/10 sm:rounded-[1.75rem]"
            >
              <button
                type="button"
                onClick={(event) => openLightbox(index, event.currentTarget)}
                aria-label={`Open full view of ${photo.title} (${index + 1} of ${filteredPhotos.length})`}
                className="group relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <div className="relative overflow-hidden bg-surface-low">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                    className="h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle Hover Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-deep/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />

                  <span
                    className={`absolute left-3 top-3 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm sm:left-3.5 sm:top-3.5 ${badgeClass}`}
                  >
                    {photo.category}
                  </span>

                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface-lowest/90 text-primary opacity-0 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100 sm:bottom-3.5 sm:right-3.5">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <figcaption className="p-3.5 sm:p-4">
                  <h2 className="font-headline text-base font-bold text-primary transition-colors group-hover:text-sky-deep">
                    {photo.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                    {photo.caption}
                  </p>
                </figcaption>
              </button>
            </figure>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.title} — Photo ${activeIndex + 1} of ${filteredPhotos.length}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-deep/92 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-gold/35 bg-primary-deep text-white shadow-2xl sm:rounded-[2rem]"
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-4 py-3 sm:px-6 sm:py-3.5">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="inline-flex shrink-0 items-center rounded-full border border-gold/40 bg-gold/20 px-2.5 py-1 text-xs font-bold text-gold-light sm:px-3">
                  {activeIndex + 1} / {filteredPhotos.length}
                </span>
                <span className="truncate rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-sky sm:px-3 sm:text-xs">
                  {activePhoto.category}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo lightbox"
                className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-gold hover:text-primary-deep sm:h-10 sm:w-10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Image Stage */}
            <div className="relative flex min-h-[42vh] flex-1 items-center justify-center bg-[#041838] p-2.5 sm:min-h-[58vh] sm:p-6">
              <div className="relative h-[48vh] w-full sm:h-[62vh]">
                <Image
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 960px"
                  className="object-contain"
                />
              </div>

              {/* Previous & Next Controls — spacious & thumb-friendly */}
              {filteredPhotos.length > 1 ? (
                <>
                  <button
                    ref={prevButtonRef}
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="btn-press absolute left-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-primary-deep/85 text-white shadow-lg backdrop-blur-xs transition-colors hover:border-gold hover:bg-gold hover:text-primary-deep sm:left-5 sm:h-12 sm:w-12"
                  >
                    <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                  </button>

                  <button
                    ref={nextButtonRef}
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="btn-press absolute right-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-primary-deep/85 text-white shadow-lg backdrop-blur-xs transition-colors hover:border-gold hover:bg-gold hover:text-primary-deep sm:right-5 sm:h-12 sm:w-12"
                  >
                    <ChevronRight className="h-6 w-6" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            {/* Caption Footer */}
            <div className="flex flex-col gap-1 border-t border-white/15 bg-primary-deep px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
              <div className="min-w-0">
                <h3 className="font-headline text-base font-bold text-white sm:text-xl">
                  {activePhoto.title}
                </h3>
                <p className="mt-0.5 text-xs text-sky-100/85 sm:text-sm">
                  {activePhoto.caption}
                </p>
              </div>
              <p className="hidden shrink-0 text-[11px] font-medium text-sky-100/65 sm:block">
                Use ← / → keys to browse · Esc to close
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
