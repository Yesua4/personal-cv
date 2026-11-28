"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Scroll progress bar, nav shadow, two-way scroll reveals, and a back-to-top button.
export default function ScrollEffects() {
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const nav = document.getElementById("nav");
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav?.classList.toggle("scrolled", y > 20);
      setShowTop(y > 600);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Two-way scroll reveal: every `.reveal` animates in each time it enters the
    // viewport and resets when it leaves. If it left through the top of the screen
    // it comes back from above (scrolling up); otherwise it rises from below.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          const el = en.target;
          if (en.isIntersecting) {
            el.classList.add("in");
          } else {
            el.classList.remove("in");
            el.classList.toggle("from-top", en.boundingClientRect.top < 0);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const watched = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll(".reveal").forEach((el) => {
        if (!watched.has(el)) {
          watched.add(el);
          io.observe(el);
        }
      });
    scan();
    // Pick up elements added later, e.g. project cards after a filter change.
    const mo = new MutationObserver(scan);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={bar} className="progress" aria-hidden="true" />
      <button
        className={`to-top${showTop ? " show" : ""}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={20} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </>
  );
}
