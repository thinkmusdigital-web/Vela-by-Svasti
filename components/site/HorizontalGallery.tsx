"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { MediaImage } from "@/components/site/MediaImage";

export interface HorizontalGalleryItem {
  src: string;
  alt: string;
  title?: string;
  category?: string;
  href?: string;
}

interface HorizontalGalleryProps {
  items: HorizontalGalleryItem[];
  label?: string;
  /** Optional dark surface treatment. */
  dark?: boolean;
}

/**
 * Smooth horizontal gallery with native scroll-snap, pointer dragging on
 * touch devices, and keyboard-accessible arrow controls on desktop.
 */
export function HorizontalGallery({ items, label = "Gallery", dark = false }: HorizontalGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-gallery-card]");
    const amount = (card?.offsetWidth ?? 340) + 24;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  }, []);

  const arrowClass = dark
    ? "border-cream/30 text-cream hover:border-champagne-gold hover:bg-champagne-gold hover:text-ink"
    : "border-stone/25 text-ink hover:border-ink hover:bg-ink hover:text-cream";

  return (
    <div className="relative" role="region" aria-roledescription="gallery" aria-label={label}>
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
        tabIndex={0}
        aria-label={`${label} — scroll horizontally`}
      >
        {items.map((item, index) => {
          const image = (
            <figure
              data-gallery-card
              className="group relative w-[78vw] shrink-0 snap-start overflow-hidden sm:w-[52vw] lg:w-[30rem]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-espresso">
                <MediaImage
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 52vw, 78vw"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p
                    className={`font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${
                      dark ? "text-champagne-gold" : "text-champagne-gold"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                    {item.category ? <span className="ml-3 text-cream/70">{item.category}</span> : null}
                  </p>
                  {item.title ? (
                    <p className="display mt-2 text-2xl text-cream sm:text-3xl">{item.title}</p>
                  ) : null}
                </div>
                {item.href ? (
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors group-hover:border-champagne-gold group-hover:bg-champagne-gold group-hover:text-ink"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                ) : null}
              </figcaption>
            </figure>
          );

          return item.href ? (
            <Link key={`${item.src}-${index}`} href={item.href} className="shrink-0" aria-label={item.title ?? item.alt}>
              {image}
            </Link>
          ) : (
            <div key={`${item.src}-${index}`} className="shrink-0">
              {image}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className={`font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] ${dark ? "text-cream/50" : "text-fog"}`}>
          Drag or use the arrows
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous images"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${arrowClass}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next images"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${arrowClass}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
