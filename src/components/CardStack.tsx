"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useState, type KeyboardEvent, type ReactNode } from "react";

/*
 * Fanned 3D card stack: the active card sits in front, neighbours fan out
 * behind it. Swipe the front card, click a side card, use ← →, or the dots.
 * Auto-advances and pauses while hovered.
 */

type Props<T extends { id: string; title: string }> = {
  items: T[];
  cardWidth: number;
  cardHeight: number;
  /** How many cards are visible around the active one (odd works best). */
  maxVisible?: number;
  /** 0..0.8, higher means more overlap. */
  overlap?: number;
  /** Total fan angle in degrees. */
  spreadDeg?: number;
  depthPx?: number;
  autoAdvance?: boolean;
  intervalMs?: number;
  renderCard: (item: T, state: { active: boolean }) => ReactNode;
};

const wrap = (n: number, len: number) => (len ? ((n % len) + len) % len : 0);

/** Shortest signed distance from the active index to i, wrapping around. */
function offsetOf(i: number, active: number, len: number) {
  const raw = i - active;
  if (len <= 1) return raw;
  const alt = raw > 0 ? raw - len : raw + len;
  return Math.abs(alt) < Math.abs(raw) ? alt : raw;
}

export default function CardStack<T extends { id: string; title: string }>({
  items,
  cardWidth,
  cardHeight,
  maxVisible = 3,
  overlap = 0.6,
  spreadDeg = 9,
  depthPx = 90,
  autoAdvance = true,
  intervalMs = 3500,
  renderCard,
}: Props<T>) {
  const reduceMotion = useReducedMotion();
  const len = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => setActive((a) => wrap(a, len)), [len]);

  const prev = useCallback(() => setActive((a) => wrap(a - 1, len)), [len]);
  const next = useCallback(() => setActive((a) => wrap(a + 1, len)), [len]);

  useEffect(() => {
    if (!autoAdvance || reduceMotion || paused || len < 2) return;
    const id = window.setInterval(next, Math.max(1200, intervalMs));
    return () => window.clearInterval(id);
  }, [autoAdvance, reduceMotion, paused, len, intervalMs, next, active]);

  if (!len) return null;

  const maxOffset = Math.floor(maxVisible / 2);
  const spacing = Math.max(10, Math.round(cardWidth * (1 - overlap)));
  const stepDeg = maxOffset ? spreadDeg / maxOffset : 0;

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = Math.min(140, cardWidth * 0.2);
    if (info.offset.x > threshold || info.velocity.x > 600) prev();
    else if (info.offset.x < -threshold || info.velocity.x < -600) next();
  };

  return (
    <div
      className="fan"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="fan-stage"
        style={{ height: cardHeight + 70 }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        onKeyDown={onKeyDown}
      >
        <div className="fan-glow" aria-hidden="true" />
        <div className="fan-track">
          <AnimatePresence initial={false}>
            {items.map((item, i) => {
              const off = offsetOf(i, active, len);
              const abs = Math.abs(off);
              if (abs > maxOffset) return null;
              const isActive = off === 0;
              return (
                <motion.div
                  key={item.id}
                  className={`fan-card${isActive ? " is-active" : ""}`}
                  style={{ width: cardWidth, height: cardHeight, zIndex: 100 - abs }}
                  initial={reduceMotion ? false : { opacity: 0, y: 60, x: off * spacing, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    x: off * spacing,
                    y: abs * 10 + (isActive ? -18 : 0),
                    rotateZ: off * stepDeg,
                    rotateX: isActive ? 0 : 10,
                    scale: isActive ? 1.02 : 0.92,
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  onClick={() => !isActive && setActive(i)}
                  aria-hidden={!isActive}
                  {...(isActive
                    ? { drag: "x" as const, dragConstraints: { left: 0, right: 0 }, dragElastic: 0.18, onDragEnd }
                    : {})}
                >
                  <div className="fan-card-depth" style={{ transform: `translateZ(${-abs * depthPx}px)` }}>
                    {renderCard(item, { active: isActive })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="fan-dots">
        {items.map((it, idx) => (
          <button
            key={it.id}
            className={idx === active ? "on" : undefined}
            aria-label={`Show ${it.title}`}
            aria-current={idx === active}
            onClick={() => setActive(idx)}
          />
        ))}
      </div>
    </div>
  );
}
