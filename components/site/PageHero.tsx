import type { ReactNode } from "react";
import { MediaImage } from "@/components/site/MediaImage";
import { TextEffect } from "@/components/core/text-effect";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  /** Optional call-to-action row rendered beneath the intro. */
  actions?: ReactNode;
  /** Optional short metadata line (e.g. "Raipur · Chhattisgarh"). */
  meta?: string;
  /** Shorter hero for utility / legal pages. */
  compact?: boolean;
}

/**
 * Cinematic inner-page hero. Uses authentic property photography as a
 * full-bleed backdrop beneath the transparent site header.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  actions,
  meta,
  compact = false,
}: PageHeroProps) {
  return (
    <header
      className={`relative flex items-end overflow-hidden bg-espresso text-cream ${
        compact ? "min-h-[58svh]" : "min-h-[78svh]"
      }`}
    >
      {image ? (
        <div className="absolute inset-0">
          <MediaImage
            src={image}
            alt={imageAlt ?? ""}
            sizes="100vw"
            priority
            className="hero-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-espresso via-chocolate to-ink" />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream/10 to-transparent"
      />

      <div className="shell relative z-10 w-full pb-16 pt-36 sm:pb-20 lg:pb-24 lg:pt-44">
        <div className="max-w-4xl">
          <p className="flex items-center gap-4 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.34em] text-champagne-gold">
            <span className="hero-line block h-px w-10 bg-champagne-gold/70" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="h-hero mt-6 text-cream">
            <TextEffect per="char" stagger={16}>
              {title}
            </TextEffect>
          </h1>
          {intro ? (
            <p className="mt-6 max-w-2xl text-[1.02rem] leading-[1.8] text-cream/78 sm:text-[1.08rem]">
              <TextEffect per="word" stagger={20} delay={260}>
                {intro}
              </TextEffect>
            </p>
          ) : null}
          {actions ? <div className="mt-9 flex flex-wrap gap-3">{actions}</div> : null}
        </div>

        <div className="mt-14 flex items-end justify-between gap-6 border-t border-cream/15 pt-5">
          <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-cream/55">
            {meta ?? "Vela by Svasti · vip square, Raipur"}
          </p>
          <span aria-hidden="true" className="hidden items-center gap-3 text-cream/45 sm:flex">
            <span className="font-sans text-[0.58rem] uppercase tracking-[0.3em]">Scroll</span>
            <svg className="scroll-cue" width="16" height="22" viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M8 1v18M2 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </header>
  );
}
