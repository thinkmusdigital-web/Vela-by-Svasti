"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface ParallaxImageProps {
  src: string;
  alt: string;
  /** Aspect / sizing classes for the clipped frame. */
  className?: string;
  /** Extra classes for the image itself. */
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Vertical travel in pixels across the viewport. */
  speed?: number;
  /** Base scale to avoid exposing edges while translating. */
  scale?: number;
}

/**
 * Subtle scroll parallax for editorial photography. Runs a single rAF-driven
 * transform per frame and is fully disabled for reduced-motion users.
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "100vw",
  priority = false,
  speed = 90,
  scale = 1.14,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      image.style.transform = `scale(${scale})`;
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const y = Math.max(-1, Math.min(1, progress)) * speed;
      image.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale})`;
    };

    const request = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [scale, speed]);

  return (
    <div ref={frameRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={imageRef}
        className="absolute inset-0 h-full w-full will-change-transform"
        style={{ transform: `scale(${scale})` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imageClassName}`}
        />
      </div>
    </div>
  );
}
