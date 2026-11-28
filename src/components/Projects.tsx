"use client";

import { useState } from "react";
import { projectFilters, projects, type Project, type ProjectCategory } from "@/data/cv";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  return (
    <>
      <div className="filters">
        {projectFilters.map((f) => (
          <button
            key={f.key}
            className={filter === f.key ? "active" : undefined}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="cards">
        {projects
          .filter((p) => filter === "all" || p.category === filter)
          .map((p, i) => (
            // Keying on the filter replays the staggered fade-in each time it changes.
            <ProjectCard key={`${filter}-${p.name}`} project={p} delay={i * 0.07} />
          ))}
      </div>
    </>
  );
}

function ProjectCard({ project: p, delay }: { project: Project; delay: number }) {
  // If the screenshot is missing, fall back to the initials badge.
  const [imgOk, setImgOk] = useState(true);

  return (
    <article className="card" style={{ animationDelay: `${delay}s` }}>
      <div className="thumb">
        <b>{p.badge}</b>
        {imgOk && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy" onError={() => setImgOk(false)} />
        )}
      </div>
      <div className="body">
        <p className="meta">{p.type}</p>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <p className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
        <p className="links">
          <a className="live" href={p.live} target="_blank" rel="noopener">
            Live demo
          </a>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener">
              GitHub repo
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
