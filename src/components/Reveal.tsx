"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Fades its content in the first time it scrolls into view.
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before fading in, for staggered groups. */
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [settled, setSettled] = useState(false);

  // Drop the stagger delay once the fade-in is over so hover effects respond instantly.
  useEffect(() => {
    if (!inView || !delay) return;
    const t = setTimeout(() => setSettled(true), (delay + 0.7) * 1000);
    return () => clearTimeout(t);
  }, [inView, delay]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([en]) => {
        if (en.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`reveal${inView ? " in" : ""}${className ? " " + className : ""}`}
      style={delay && !settled ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </article>
  );
}
