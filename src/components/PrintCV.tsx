import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, GithubIcon } from "@/components/BrandIcons";
import {
  achievements,
  education,
  experience,
  professionalSkills,
  profile,
  projects,
  skillLevels,
  techStack,
} from "@/data/cv";

/**
 * The résumé layout used for "Download PDF" / Ctrl+P.
 * Hidden on screen; shown only in print (see the PRINT block in globals.css).
 * Two columns: a navy sidebar (photo, contact, skills) and a white main
 * column (profile, experience, projects, education, achievements).
 */
const host = (url: string) => url.replace(/^https?:\/\/(www\.|web\.)?/, "").replace(/\/$/, "");

export default function PrintCV() {
  const parts = profile.name.split(" ");
  const last = parts.pop();

  return (
    <div className="print-cv" aria-hidden="true">
      <div className="pcv-rail" />
      <div className="pcv-grid">
        {/* ── SIDEBAR ── */}
        <aside className="pcv-side">
          {/* Plain <img> so it is fetched up front and prints reliably */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pcv-photo" src={profile.photo} alt="" loading="eager" />
          <h1 className="pcv-name">
            <span>{parts.join(" ")}</span>
            <span>{last}</span>
          </h1>
          <p className="pcv-role">{profile.title}</p>

          <h2 className="pcv-side-h">Contact</h2>
          <ul className="pcv-contact">
            <li>
              <MapPin aria-hidden="true" />
              <span>{profile.location}</span>
            </li>
            <li>
              <Mail aria-hidden="true" />
              <span>{profile.email}</span>
            </li>
            <li>
              <Phone aria-hidden="true" />
              <span>{profile.phone.label}</span>
            </li>
            <li>
              <GithubIcon />
              <span>{host(profile.github)}</span>
            </li>
            <li>
              <FacebookIcon />
              <span>{host(profile.facebook)}</span>
            </li>
            <li>
              <Globe aria-hidden="true" />
              <span>personal-cv-kohl.vercel.app</span>
            </li>
          </ul>

          <h2 className="pcv-side-h">Skill levels</h2>
          <ul className="pcv-levels">
            {skillLevels.map((s) => (
              <li key={s.label}>
                <span className="pcv-lvl-row">
                  <span>{s.label}</span>
                  <span>{s.value}%</span>
                </span>
                <span className="pcv-lvl-track">
                  <i style={{ width: `${s.value}%` }} />
                </span>
              </li>
            ))}
          </ul>

          <h2 className="pcv-side-h">Tech stack</h2>
          <div className="pcv-skills">
            {techStack.map((g) => (
              <div key={g.group}>
                <p className="pcv-skill-group">{g.group}</p>
                <p className="pcv-skill-items">
                  {g.items.map((item, i) => (
                    <span key={item}>
                      {i > 0 && <span className="pcv-dot"> · </span>}
                      <span className="pcv-nowrap">{item}</span>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <h2 className="pcv-side-h">Professional skills</h2>
          <p className="pcv-skill-items">
            {professionalSkills.map((item, i) => (
              <span key={item}>
                {i > 0 && <span className="pcv-dot"> · </span>}
                <span className="pcv-nowrap">{item}</span>
              </span>
            ))}
          </p>
        </aside>

        {/* ── MAIN ── */}
        <main className="pcv-main">
          <section>
            <h2 className="pcv-h">Profile</h2>
            <p className="pcv-summary">{profile.about}</p>
            <p className="pcv-summary pcv-objective">
              <strong>Career objective:</strong> {profile.objective}
            </p>
          </section>

          <section>
            <h2 className="pcv-h">Experience</h2>
            {experience.map((r) => (
              <article key={r.title} className="pcv-entry">
                <h3 className="pcv-entry-title">{r.title}</h3>
                <p className="pcv-entry-org">{r.meta}</p>
                {r.text && <p className="pcv-text">{r.text}</p>}
              </article>
            ))}
          </section>

          <section>
            <h2 className="pcv-h">Selected projects</h2>
            {projects.map((p) => (
              <article key={p.name} className="pcv-project">
                <h3 className="pcv-entry-title">
                  {p.name}
                  <span className="pcv-tech"> · {p.tags.slice(0, 4).join(" · ")}</span>
                </h3>
                <p>{p.description}</p>
              </article>
            ))}
          </section>

          <section>
            <h2 className="pcv-h">Education</h2>
            {education.map((e) => (
              <article key={e.title} className="pcv-entry">
                <h3 className="pcv-entry-title">{e.title}</h3>
                <p className="pcv-entry-org">{e.meta}</p>
                {e.text && <p className="pcv-text">{e.text}</p>}
              </article>
            ))}
          </section>

          <section>
            <h2 className="pcv-h">Achievements</h2>
            <ul className="pcv-bullets">
              {achievements.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
