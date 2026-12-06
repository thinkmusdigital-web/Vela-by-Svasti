import type { ReactNode } from "react";

/**
 * Page transition shell for the public site. Each navigation mounts a fresh
 * template instance, so the entry animation replays without blocking content.
 * Motion is CSS-only and disabled under prefers-reduced-motion.
 */
export default function PublicTemplate({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
