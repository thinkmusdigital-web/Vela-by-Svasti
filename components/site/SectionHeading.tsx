import type { ReactNode } from "react";
import { TextEffect } from "@/components/core/text-effect";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  align?: "left" | "center";
  dark?: boolean;
  id?: string;
  /** Optional editorial index shown before the eyebrow, e.g. "02". */
  index?: string;
  /** Optional action row aligned with the heading. */
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  dark = false,
  id,
  index,
  action,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow ? (
        <p
          className={`flex items-center gap-4 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.3em] ${
            dark ? "text-brass" : "text-brass-deep"
          } ${centered ? "justify-center" : ""}`}
        >
          {index ? <span className="text-[0.82rem] tracking-[0.1em] opacity-70">{index}</span> : null}
          <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      {title ? (
        <h2 id={id} className={`h-section mt-5 ${dark ? "text-cream" : "text-ink"}`}>
          <TextEffect inView per="char" stagger={14}>
            {title}
          </TextEffect>
        </h2>
      ) : null}
      {body ? (
        <p className={`mt-5 text-[1rem] leading-[1.8] ${dark ? "text-cream/70" : "text-stone"}`}>
          <TextEffect inView per="word" stagger={18} delay={100}>
            {body}
          </TextEffect>
        </p>
      ) : null}
      {action ? <div className={`mt-7 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>{action}</div> : null}
    </div>
  );
}
