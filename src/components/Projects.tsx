"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import CardStack from "@/components/CardStack";
import { projectFilters, projects, type Project, type ProjectCategory } from "@/data/cv";

type Filter = "all" | ProjectCategory;

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  // Size the cards from the container so the whole fan fits, phones included.
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(960);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const narrow = width < 560;
  const overlap = narrow ? 0.88 : 0.6;
  const fanFactor = (1 + 2 * (1 - overlap)) * 1.1;
  const cardWidth = Math.round(Math.min(480, width / fanFactor));
  // Portrait cards on phones so the screenshot and the text both have room.
  const cardHeight = Math.round(cardWidth * (narrow ? 1.5 : 0.72));

  return (
    <>
      <div className="filters reveal" role="tablist" aria-label="Project categories">
        {projectFilters.map((f) => {
          const on = filter === f.key;
          const count = f.key === "all" ? projects.length : projects.filter((p) => p.category === f.key).length;
          return (
            <button key={f.key} role="tab" aria-selected={on} className={on ? "active" : undefined} onClick={() => setFilter(f.key)}>
              {on && (
                <motion.span
                  layoutId="filter-pill"
                  className="pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="label">{f.label}</span>
              <span className="count">{count}</span>
            </button>
          );
        })}
      </div>

      <div ref={box} className="reveal">
        <CardStack
          // Remount per filter so the stack starts at the first card and animates in.
          key={filter}
          items={visible.map((p) => ({ ...p, id: p.name, title: p.name }))}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          overlap={overlap}
          spreadDeg={narrow ? 6 : 9}
          renderCard={(p, { active }) => <ProjectCard project={p} active={active} />}
        />
        <p className="fan-hint">Swipe, click a card, or use ← → to browse. Hover to pause.</p>
      </div>
    </>
  );
}

const categoryLabel: Record<ProjectCategory, string> = {
  client: "Client work",
  school: "Academic",
  church: "Church & community",
};

function ProjectCard({ project: p, active }: { project: Project; active: boolean }) {
  // If the screenshot is missing, show a gradient cover with the initials badge.
  const [imgOk, setImgOk] = useState(true);

  return (
    <article className="pcard">
      <div className="pcard-media">
        <b className="pcard-badge">{p.badge}</b>
        {imgOk && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={`Screenshot of ${p.name}`} draggable={false} onError={() => setImgOk(false)} />
        )}
      </div>
      <div className="pcard-shade" aria-hidden="true" />
      <div className="pcard-dim" aria-hidden="true" />

      <div className="pcard-body">
        <p className="pcard-tags-top">
          <span className="pcard-type">{p.type}</span>
          <span className="pcard-cat">{categoryLabel[p.category]}</span>
        </p>
        <h3>{p.name}</h3>
        <p className="pcard-desc">{p.description}</p>
        <ul className="pcard-stack">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="pcard-links">
          <a href={p.live} target="_blank" rel="noopener" tabIndex={active ? 0 : -1} className="pcard-live">
            Live demo <Arrow />
          </a>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener" tabIndex={active ? 0 : -1} className="pcard-repo">
              GitHub <Arrow />
            </a>
          )}
        </p>
      </div>
    </article>
  );
}

function Arrow() {
  return (
    <svg className="arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
