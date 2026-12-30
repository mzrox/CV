import Nav from "@/components/Nav";
import Typing from "@/components/Typing";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import { Arrow, Doc, Download, GitHub, Mail } from "@/components/icons";
import { certificates, experience, profile, projects, skills } from "@/lib/data";

const bars = Array.from({ length: 36 }, (_, i) => {
  const env = Math.sin((Math.PI * (i + 0.5)) / 36);
  return { d: `${(-(i * 37) % 1600) / 1000}s`, h: `${Math.round(22 + env * 70)}%`, s: `${1.1 + ((i * 7) % 9) / 10}s` };
});

export default function Home() {
  const open = projects.filter((p) => p.repo).length;
  return (
    <main id="top">
      <Nav />
      <Reveal />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="card hero-main rv">
            <span className="status"><span className="pulse" />AI Developer at WESOLVD<span className="loc"> · {profile.location}</span></span>
            <h1>{profile.name}</h1>
            <p className="role">{profile.title}</p>
            <Typing lines={profile.roles} />
            <p className="intro">{profile.intro}</p>
            <div className="cta">
              <a className="btn primary" href="#projects">See my work <Arrow /></a>
              <a className="btn" href={profile.cv} target="_blank" rel="noopener"><Download /> CV</a>
              <a className="btn" href={profile.portfolio} target="_blank" rel="noopener"><Doc /> AI portfolio</a>
            </div>
            <div className="chips">
              <span className="chip gold strong"><span className="dot" />Gold Medalist · BS Computer Science</span>
              <span className="chip">CGPA 3.94 / 4.00</span>
              <span className="chip">{projects.length} projects · {open} open source</span>
            </div>
          </div>
          <div className="hero-side">
            <div className="card photo rv">
              <img src="/photo.webp" alt={`${profile.name} at graduation, wearing the gold medal`} width={460} height={460} />
              <div className="badge"><span className="medal"><svg viewBox="0 0 24 24" width="55%" height="55%" fill="currentColor" aria-hidden><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg></span><div><b>Gold Medalist</b><span>Riphah International University</span></div></div>
            </div>
            <div className="card wave-card rv" aria-hidden>
              <div className="wave">{bars.map((b, i) => <i key={i} style={{ animationDelay: b.d, animationDuration: b.s, maxHeight: b.h }} />)}</div>
              <div className="lbl"><b>Voice AI</b>streaming · 200–400 ms</div>
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="wrap">
          <div className="head rv"><div><h2><span className="hash">#</span>About</h2><p>Applied AI engineer with a builder's habit: if a business runs it every day, I want to automate it.</p></div></div>
          <div className="card term rv">
            <div className="bar"><i /><i /><i /><span>about.md</span></div>
            <div className="body">
              <div className="prompt"><span className="u">mzrox</span><span className="d">~ $</span>cat about.md</div>
              <ul className="rows">{profile.about.map(([a, b]) => <li key={a}><div><b>{a}:</b> <span>{b}</span></div></li>)}</ul>
              <div className="prompt"><span className="u">mzrox</span><span className="d">~ $</span><span className="caret" /></div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="wrap">
          <div className="head rv"><div><h2><span className="hash">#</span>Projects</h2><p>Everything I&apos;ve built, from production AI platforms to open-source tools. Open any project for the details.</p></div>
            <a className="btn" href={profile.github} target="_blank" rel="noopener"><GitHub /> GitHub</a></div>
          <Projects />
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <div className="head rv"><div><h2><span className="hash">#</span>Experience</h2><p>From freelance automation to leading production AI work.</p></div></div>
          <div className="card xp rv">
            {experience.map((x) => (
              <div key={x.role} className={`xrow${x.now ? " now" : ""}`}>
                <div className="when">{x.when}</div>
                <div className="node"><i /></div>
                <div><h4>{x.role} <span>· {x.org}</span></h4><div className="where">{x.where}</div><ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
              </div>
            ))}
          </div>
          <div className="edu">
            <div className="card rv">
              <h4>BS Computer Science</h4>
              <div className="sub">Riphah International University, Lahore · 2022 – 2025</div>
              <div className="big-medal"><span className="medal"><svg viewBox="0 0 24 24" width="55%" height="55%" fill="currentColor" aria-hidden><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg></span><div><b>Gold Medalist</b><span>CGPA 3.94 / 4.00</span></div></div>
              <ul className="list">
                <li>Final year project: FYP Management Portal with AI modules for meetings, market scoring and project suggestions</li>
                <li>Research collaboration framing my production AI projects as research work</li>
                <li>Guest speaker, Riphah AI Community: “AI Agents and Automation: How AI is Reshaping Software Development” (Aug 2026)</li>
              </ul>
            </div>
            <div className="card rv">
              <h4>Certificates</h4>
              <div className="sub">15 Coursera certificates, verifiable at coursera.org/verify</div>
              <div className="certs">{certificates.map(([org, name, when]) => <div key={name} className="cert"><b>{name}</b><span>{org} · {when}</span></div>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <div className="head rv"><div><h2><span className="hash">#</span>Skills</h2><p>The tools I reach for, grouped by what they&apos;re for.</p></div></div>
          <div className="card skills rv">
            {skills.map(([lab, items]) => (
              <div key={lab} className="srow"><div className="lab">{lab}</div><div className="chips">{items.map((s) => <span key={s} className="chip">{s}</span>)}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="card contact rv">
            <h2>Have something worth automating?</h2>
            <p>I&apos;m happy to talk about AI agents, voice AI, automation or a role on your team.</p>
            <div className="cta">
              <a className="btn primary" href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener"><GitHub /> github.com/mzrox</a>
              <a className="btn" href={profile.cv} target="_blank" rel="noopener"><Download /> Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <footer><div className="wrap"><span>© 2026 {profile.name}</span><span>{profile.location}</span></div></footer>
    </main>
  );
}
