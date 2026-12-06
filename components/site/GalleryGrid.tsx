"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GALLERY_CATEGORY_LABELS,
  type GalleryCategory,
} from "@/lib/constants";

export interface GalleryItem {
  id: string;
  title: string | null;
  alt: string;
  category: string;
  url: string;
  aspect?: string;
}

/**
 * Luxury gallery: asymmetric masonry tiles, live category filtering, and a
 * full-screen lightbox with keyboard, arrow-button and touch-swipe navigation.
 */
export function GalleryGrid({ images }: { images: GalleryItem[] }) {
  const [category, setCategory] = useState<string>("ALL");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const categories = useMemo(() => {
    const present = Array.from(new Set(images.map((image) => image.category)));
    return ["ALL", ...present];
  }, [images]);

  const visible = useMemo(
    () => (category === "ALL" ? images : images.filter((image) => image.category === category)),
    [images, category],
  );

  const active = activeIndex !== null ? visible[activeIndex] : null;

  const close = useCallback(() => {
    setActiveIndex(null);
    restoreRef.current?.focus();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  const open = (index: number, trigger: HTMLElement) => {
    restoreRef.current = trigger;
    setActiveIndex(index);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, step]);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          {categories.map((item) => {
            const label = item === "ALL" ? "All" : GALLERY_CATEGORY_LABELS[item as GalleryCategory];
            const count = item === "ALL" ? images.length : images.filter((image) => image.category === item).length;
            const isActive = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setActiveIndex(null);
                }}
                aria-pressed={isActive}
                className={`shrink-0 border px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive
                    ? "border-ink bg-ink text-cream"
                    : "border-line bg-transparent text-stone hover:border-brass hover:text-brass-deep"
                }`}
              >
                {label}
                <span className={`ml-2 text-[0.6rem] ${isActive ? "text-brass" : "text-fog/70"}`}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="shrink-0 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-fog">
          {visible.length} {visible.length === 1 ? "image" : "images"}
        </p>
      </div>

      {visible.length > 0 ? (
        <ul className="masonry mt-8">
          {visible.map((image, index) => (
            <li key={image.id}>
              <button
                type="button"
                onClick={(event) => open(index, event.currentTarget)}
                aria-label={`Open ${image.title ?? image.alt} in full screen`}
                className="group block w-full text-left focus-visible:outline-offset-4"
              >
                <figure className="overflow-hidden bg-espresso">
                  <div className="relative overflow-hidden" style={{ aspectRatio: image.aspect ?? "4 / 3" }}>
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-cream/50 text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  {image.title ? (
                    <figcaption className="flex items-center justify-between gap-4 px-4 py-3.5">
                      <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ink">
                        {image.title}
                      </span>
                      <span className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-fog">
                        {GALLERY_CATEGORY_LABELS[image.category as GalleryCategory] ?? image.category}
                      </span>
                    </figcaption>
                  ) : null}
                </figure>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 border border-line bg-sand p-8 text-[0.95rem] text-stone">
          No photographs in this category yet.
        </p>
      )}

      {active && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title ?? active.alt}
          className="fixed inset-0 z-[100] flex flex-col bg-ink/97 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-cream/60">
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="mx-2 text-cream/30">/</span>
              {String(visible.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-champagne-gold hover:bg-champagne-gold hover:text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16"
            onTouchStart={(event) => {
              touchStart.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return;
              const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
              if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1);
              touchStart.current = null;
            }}
          >
            <div className="lightbox-panel relative h-full w-full max-w-6xl">
              <Image
                src={active.url}
                alt={active.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-ink/40 text-cream transition-colors hover:border-champagne-gold hover:bg-champagne-gold hover:text-ink sm:left-5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream/30 bg-ink/40 text-cream transition-colors hover:border-champagne-gold hover:bg-champagne-gold hover:text-ink sm:right-5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="px-5 pb-6 pt-2 sm:px-8">
            <p className="display text-2xl text-cream">{active.title ?? active.alt}</p>
            <p className="mt-1 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-champagne-gold">
              {GALLERY_CATEGORY_LABELS[active.category as GalleryCategory] ?? active.category}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
