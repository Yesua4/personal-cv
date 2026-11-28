import type { CSSProperties, ReactNode } from "react";

// Marks content to slide/fade in as it scrolls into view (both directions).
// The animation itself is driven by ScrollEffects, which watches every `.reveal`.
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before animating, for staggered groups. */
  delay?: number;
}) {
  return (
    <article className={`reveal${className ? " " + className : ""}`} style={delayStyle(delay)}>
      {children}
    </article>
  );
}

/** Inline style that staggers a `.reveal` element by `delay` seconds. */
export function delayStyle(delay: number): CSSProperties | undefined {
  return delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined;
}
