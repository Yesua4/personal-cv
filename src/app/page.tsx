import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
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
  techStack,
} from "@/data/cv";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <ScrollEffects />

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hello">Hi, I&apos;m</p>
              <h1>{profile.name}</h1>
              <p className="title">{profile.title}</p>
              <p className="intro">{profile.intro.replace("{count}", projectCountWord)}</p>
              <p className="objective">
                <strong>Career objective:</strong> {profile.objective}
              </p>
              <div className="cta">
                <a className="btn primary" href="#projects">
                  View my projects
                </a>
                <a className="btn" href="#contact">
                  Contact me
                </a>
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
                  <b>Location</b> {profile.location}
                </li>
                <li>
                  <b>Email</b> <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <b>Phone</b> <a href={profile.phone.href}>{profile.phone.label}</a>
                </li>
                <li>
                  <b>Interests</b> {profile.interests}
                </li>
              </ul>
            </div>
          </section>

          <section id="education" className="section">
            <h2 className="reveal">Education</h2>
            <div className="timeline">
              {education.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.1}>
                  <h3>{e.title}</h3>
                  <p className="meta">{e.meta}</p>
                  {e.text && <p>{e.text}</p>}
                </Reveal>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <h2 className="reveal">Tech stack</h2>
            <div className="stack">
              {techStack.map((g, i) => (
                <Reveal key={g.group} className="stack-group" delay={i * 0.1}>
                  <h3>{g.group}</h3>
                  <p className="chips">
                    {g.items.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                </Reveal>
              ))}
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
                github.com/Yesua4
              </a>
              <a
                className="btn"
                href="https://github.com/Yesua4/Student-Budget-Tracker-Management-System"
                target="_blank"
                rel="noopener"
              >
                Student Budget Tracker repo
              </a>
            </div>
          </section>

          <section id="experience" className="section">
            <h2 className="reveal">Experience</h2>
            <div className="timeline">
              {experience.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.1}>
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
              {achievements.map((a, i) => (
                <li key={a} className="reveal" style={delayStyle(i * 0.1)}>
                  {a}
                </li>
              ))}
            </ul>
          </section>

          <section id="contact" className="section">
            <h2 className="reveal">Let&apos;s connect</h2>
            <p className="reveal">I&apos;m open to internships and freelance projects. Reach out through any of these.</p>
            <div className="cta reveal" style={delayStyle(0.12)}>
              <a className="btn primary" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener">
                GitHub
              </a>
              <a className="btn" href={profile.facebook} target="_blank" rel="noopener">
                Facebook
              </a>
              {/* LinkedIn: add a button here once the profile exists */}
            </div>
          </section>
        </div>
      </main>

      <footer>
        © {new Date().getFullYear()} {profile.name} · Built with Next.js and TypeScript
      </footer>
    </>
  );
}
