import { ArrowRight, Award, FolderGit2, Mail, MapPin, Medal, Phone, Rocket, Sparkles, TrendingUp, Trophy } from "lucide-react";
import type { CSSProperties } from "react";
import { FacebookIcon, GithubIcon } from "@/components/BrandIcons";
import DownloadPDF from "@/components/DownloadPDF";
import Icon from "@/components/Icon";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import PrintCV from "@/components/PrintCV";
import Projects from "@/components/Projects";
import Reveal, { delayStyle } from "@/components/Reveal";
import ScrollEffects from "@/components/ScrollEffects";
import TypingCode from "@/components/TypingCode";
import {
  achievements,
  education,
  experience,
  heroCode,
  professionalSkills,
  profile,
  projectCountWord,
  skillLevels,
  techStack,
} from "@/data/cv";

const achievementIcons = [Trophy, Medal, Award, Rocket];

export default function Home() {
  return (
    <>
      {/* What "Download PDF" / Ctrl+P produces: a separate one-page résumé layout */}
      <PrintCV />
      <Loader />
      <Nav />
      <ScrollEffects />

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hello">
                <span className="status-dot" aria-hidden="true" />
                Hi, I&apos;m
              </p>
              <h1>{profile.name}</h1>
              <p className="title">{profile.title}</p>
              <p className="intro">{profile.intro.replace("{count}", projectCountWord)}</p>
              <p className="objective">
                <strong>Career objective:</strong> {profile.objective}
              </p>
              <div className="cta">
                <a className="btn primary" href="#projects">
                  View my projects <ArrowRight className="i-right" />
                </a>
                <DownloadPDF className="btn ghost" />
              </div>
            </div>
            <div className="hero-side">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="photo" src={profile.photo} alt={`Portrait of ${profile.name}`} />
              <TypingCode text={heroCode} />
            </div>
          </div>
        </section>

        <div className="wrap">
          <section id="about" className="section">
            <h2 className="reveal">About me</h2>
            <div className="grid two">
              <p className="reveal">{profile.about}</p>
              <ul className="facts reveal" style={delayStyle(0.12)}>
                <li>
                  <span className="fact-icon"><MapPin aria-hidden="true" /></span>
                  <span><b>Location</b> {profile.location}</span>
                </li>
                <li>
                  <span className="fact-icon"><Mail aria-hidden="true" /></span>
                  <span><b>Email</b> <a href={`mailto:${profile.email}`}>{profile.email}</a></span>
                </li>
                <li>
                  <span className="fact-icon"><Phone aria-hidden="true" /></span>
                  <span><b>Phone</b> <a href={profile.phone.href}>{profile.phone.label}</a></span>
                </li>
                <li>
                  <span className="fact-icon"><Sparkles aria-hidden="true" /></span>
                  <span><b>Interests</b> {profile.interests}</span>
                </li>
              </ul>
            </div>
          </section>

          <section id="education" className="section">
            <h2 className="reveal">Education</h2>
            <div className="timeline">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.1}>
                  <span className="t-icon"><Icon name={e.icon} size={16} /></span>
                  <h3>{e.title}</h3>
                  <p className="meta">{e.meta}</p>
                  {e.text && <p>{e.text}</p>}
                </Reveal>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <h2 className="reveal">Skills</h2>
            <div className="skills-card reveal">
              <div className="skills-head">
                <div>
                  <h3>Skill levels</h3>
                  <p>How confident I am with the tools I use most</p>
                </div>
                <span className="learning">
                  <TrendingUp aria-hidden="true" /> Always learning
                </span>
              </div>
              <ul className="skill-bars">
                {skillLevels.map((sk, i) => (
                  <li key={sk.label} style={{ "--lvl": sk.value, "--c": sk.color, "--i": i } as CSSProperties}>
                    <span className="sb-label">{sk.label}</span>
                    <span className="sb-num" aria-hidden="true" />
                    <span className="sr-only">{sk.value}%</span>
                    <span className="sb-track" aria-hidden="true">
                      <i />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="skills-card reveal" style={delayStyle(0.1)}>
              <div className="skills-head">
                <div>
                  <h3>Tech stack</h3>
                  <p>Other tools and platforms I work with</p>
                </div>
              </div>
              <div className="tool-groups">
                {techStack.map((g) => (
                  <div key={g.group} className="tool-group">
                    <p className="tool-label">{g.group}</p>
                    <p className="chips">
                      {g.items.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="soft-title reveal">Professional skills</h3>
            <p className="chips reveal" style={delayStyle(0.1)}>
              {professionalSkills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </p>
          </section>

          <section id="projects" className="section">
            <h2 className="reveal">Projects</h2>
            <p className="note reveal">Filter by type. Each card links to the live site.</p>
            <Projects />
          </section>

          <section id="github" className="section">
            <h2 className="reveal">GitHub</h2>
            <p className="reveal">My code lives on GitHub, including the Student Budget Tracker repository.</p>
            <div className="cta reveal" style={delayStyle(0.12)}>
              <a className="btn primary" href={profile.github} target="_blank" rel="noopener">
                <GithubIcon /> github.com/Yesua4
              </a>
              <a
                className="btn"
                href="https://github.com/Yesua4/Student-Budget-Tracker-Management-System"
                target="_blank"
                rel="noopener"
              >
                <FolderGit2 /> Student Budget Tracker repo
              </a>
            </div>
          </section>

          <section id="experience" className="section">
            <h2 className="reveal">Experience</h2>
            <div className="timeline">
              {experience.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.1}>
                  <span className="t-icon"><Icon name={e.icon} size={16} /></span>
                  <h3>{e.title}</h3>
                  <p className="meta">{e.meta}</p>
                  <p>{e.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="achievements" className="section">
            <h2 className="reveal">Achievements</h2>
            <ul className="ach">
              {achievements.map((a, i) => {
                const AchIcon = achievementIcons[i % achievementIcons.length];
                return (
                  <li key={a} className="reveal" style={delayStyle(i * 0.1)}>
                    <span className="ach-icon"><AchIcon aria-hidden="true" /></span>
                    <span>{a}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="contact" className="section">
            <h2 className="reveal">Let&apos;s connect</h2>
            <p className="reveal">I&apos;m open to internships and freelance projects. Reach out through any of these.</p>
            <div className="cta reveal" style={delayStyle(0.12)}>
              <a className="btn primary" href={`mailto:${profile.email}`}>
                <Mail /> Email me
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener">
                <GithubIcon /> GitHub
              </a>
              <a className="btn" href={profile.facebook} target="_blank" rel="noopener">
                <FacebookIcon /> Facebook
              </a>
              <DownloadPDF />
              {/* LinkedIn: add a button here once the profile exists */}
            </div>
          </section>
        </div>
      </main>

      <footer>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
