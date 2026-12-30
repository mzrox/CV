import Link from "next/link";
import Nav from "@/components/Nav";
import Typing from "@/components/Typing";
import Reveal from "@/components/Reveal";
import Stage from "@/components/Stage";
import Scramble from "@/components/Scramble";
import Motion from "@/components/Motion";
import Clock from "@/components/Clock";
import Intro from "@/components/Intro";
import Preview from "@/components/Preview";
import { Arrow, Doc, Download, GitHub, Mail } from "@/components/icons";
import { Card } from "@/components/Projects";
import { certificates, experience, featuredAI, featuredMore, profile, projects, skills } from "@/lib/data";

const Star = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>;
// words wrapped in * light up in the accent colour
const STATEMENT = "I'm an AI developer from Lahore. I build *chatbots,* *voice* *agents* and *automations* for small businesses in the US, and I build them to *keep* *working* long after I've handed them over.";
const MARQUEE = ["RAG", "Voice AI", "Agents", "MCP", "Ollama", "FastAPI", "Next.js", "n8n", "Deepgram", "ElevenLabs", "GPT-4o", "Gemini", "LangGraph", "PySide6", "Docker", "Shopify"];

export default function Home() {
  const pick = (slugs: string[]) => slugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  const ai = pick(featuredAI);
  const more = pick(featuredMore);
  const open = projects.filter((p) => p.repo).length;
  return (
    <main id="top">
      <Intro />
      <Stage />
      <Motion />
      <Reveal />
      <div className="progress" aria-hidden><i /></div>
      <div className="cursor" aria-hidden />
      <aside className="hud" aria-hidden><span className="pct">000</span><span className="sep" /><span className="name">Intro</span></aside>
      <div className="formtag mono" aria-hidden><i />form <b>sphere</b></div>
      <Nav />

      <section className="hero" data-hud="Intro">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="status"><span className="pulse" />AI Developer at WESOLVD<span className="loc"> · {profile.location}</span></span>
            <h1><Scramble text="Muhammad" className="l1" /><Scramble text="Muzammil Tahir" className="l2" delay={180} /></h1>
            <p className="role">{profile.title}</p>
            <Typing lines={profile.roles} />
            <p className="intro">{profile.intro}</p>
            <div className="cta">
              <a className="btn primary" href="#systems">See my work <Arrow /></a>
              <a className="btn" href={profile.cv} target="_blank" rel="noopener"><Download /> CV</a>
              <a className="btn" href={profile.portfolio} target="_blank" rel="noopener"><Doc /> AI portfolio</a>
            </div>
          </div>
          <div className="holo">
            <div className="holo-card">
              <div className="holo-frame">
                <img src="/photo.webp" alt={`${profile.name} at his graduation, wearing the gold medal`} width={1000} height={1333} />
                <span className="scan" /><span className="sheen" />
                <i className="br tl" /><i className="br tr" /><i className="br bl" /><i className="br brr" />
              </div>
              <div className="holo-meta">
                <div className="medal-row"><span className="medal"><Star /></span><div><b>Gold Medalist</b><span>BS Computer Science · CGPA 3.94</span></div></div>
                <div className="read"><span>LHR</span><Clock /></div>
              </div>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll down"><span /></a>
      </section>

      <div className="marquee" aria-hidden>
        <div className="mq-row">{[0, 1].map((k) => <div key={k} className="mq-set">{MARQUEE.map((w) => <span key={w}>{w}<i>✦</i></span>)}</div>)}</div>
        <div className="mq-row rev">{[0, 1].map((k) => <div key={k} className="mq-set">{[...MARQUEE].reverse().map((w) => <span key={w}>{w}<i>✦</i></span>)}</div>)}</div>
      </div>

      <section id="about" data-hud="About">
        <div className="wrap">
          <p className="statement">{STATEMENT.split(" ").map((w, i) => <span key={i} className={w.startsWith("*") ? "w k" : "w"}>{w.replaceAll("*", "")} </span>)}</p>
          <div className="about-grid">
            <div className="card term rv">
              <div className="bar"><i /><i /><i /><span>about.md</span></div>
              <div className="body">
                <div className="prompt"><span className="u">mzrox</span><span className="d">~ $</span>cat about.md</div>
                <ul className="rows">{profile.about.map(([a, b]) => <li key={a}><div><b>{a}:</b> <span>{b}</span></div></li>)}</ul>
                <div className="prompt"><span className="u">mzrox</span><span className="d">~ $</span><span className="caret" /></div>
              </div>
            </div>
            <div className="facts">
              {[["46", "projects shipped"], [String(open), "open-source repos"], ["15", "certificates"], ["2017", "building since"]].map(([n, l]) => (
                <div key={l} className="card fact spot rv"><b>{n}</b><span>{l}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="systems" className="show" data-hud="AI systems">
        <div className="show-pin">
          <div className="wrap show-head">
            <h2 className="big"><Scramble text="AI systems" /></h2>
            <p>Four production AI systems I designed and built. Scroll to move through them.</p>
            <div className="show-count mono"><b>01</b> / {String(ai.length).padStart(2, "0")}</div>
          </div>
          <div className="show-track">
            {ai.map((p, i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="card scard spot">
                <div className="sidx mono">{String(i + 1).padStart(2, "0")}</div>
                <Preview p={p.preview} alt={`${p.title} preview`} eager={i < 2} mid />
                <div className="sbody">
                  <h3>{p.title}{p.flagship && <span className="flag">flagship</span>}</h3>
                  <p>{p.tagline}</p>
                  <div className="tags">{p.stack.slice(0, 5).map((s) => <span key={s} className="tag">{s}</span>)}</div>
                </div>
              </Link>
            ))}
            <Link href="/projects" className="card scard sall spot">
              <span className="mono">{projects.length - ai.length - more.length} more</span>
              <b>See every project</b>
              <em>AI systems, open source, full-stack apps, client automation and design.</em>
              <span className="sall-go">All {projects.length} projects <Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <section id="projects" data-hud="Projects">
        <div className="wrap">
          <div className="head rv"><div><h2 className="big"><Scramble text="More work" /></h2><p>A few favourites outside AI. The rest, with filters, is on the projects page.</p></div>
            <a className="btn" href={profile.github} target="_blank" rel="noopener"><GitHub /> GitHub</a></div>
          <div className="grid">{more.map((p) => <Card key={p.slug} p={p} />)}</div>
          <Link href="/projects" className="card viewall spot rv">
            <div><b>View all {projects.length} projects</b><span>Open source, full-stack systems, plugins, client automation and design</span></div>
            <span className="go"><Arrow /></span>
          </Link>
        </div>
      </section>

      <section id="experience" data-hud="Experience">
        <div className="wrap">
          <div className="head rv"><div><h2 className="big"><Scramble text="Experience" /></h2><p>From freelance automation to leading production AI work.</p></div></div>
          <div className="card xp rv">
            <div className="xline" aria-hidden><i /></div>
            {experience.map((x) => (
              <div key={x.role} className={`xrow${x.now ? " now" : ""}`}>
                <div className="when">{x.when}</div>
                <div className="node"><i /></div>
                <div><h4>{x.role} <span>· {x.org}</span></h4><div className="where">{x.where}</div><ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
              </div>
            ))}
          </div>
          <div className="edu">
            <div className="card medal-card spot rv">
              <div className="coin"><Star /></div>
              <h4>Gold Medalist</h4>
              <div className="sub">BS Computer Science · Riphah International University, Lahore · 2022 – 2025</div>
              <div className="cgpa"><b>3.94</b><span>/ 4.00 CGPA</span></div>
              <ul className="list">
                <li>Final year project: FYP Management Portal with AI modules for meetings, market scoring and project suggestions</li>
                <li>Research collaboration framing my production AI projects as research work</li>
                <li>Guest speaker, Riphah AI Community: “AI Agents and Automation: How AI is Reshaping Software Development” (Aug 2026)</li>
              </ul>
            </div>
            <div className="card rv">
              <h4>Certificates</h4>
              <div className="sub">15 Coursera certificates, verifiable at coursera.org/verify</div>
              <div className="certs">{certificates.map(([org, name, when]) => <div key={name} className="cert spot"><b>{name}</b><span>{org} · {when}</span></div>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" data-hud="Skills">
        <div className="wrap">
          <div className="head rv"><div><h2 className="big"><Scramble text="Skills" /></h2><p>The tools I reach for, grouped by what they&apos;re for.</p></div></div>
          <div className="card skills rv">
            {skills.map(([lab, items]) => (
              <div key={lab} className="srow"><div className="lab">{lab}</div><div className="chips">{items.map((s) => <span key={s} className="chip">{s}</span>)}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" data-hud="Contact">
        <div className="wrap">
          <div className="card contact spot rv">
            <h2><Scramble text="Let's build something intelligent." /></h2>
            <p>AI agents, voice AI, automation, or a role on your team. I reply fast.</p>
            <div className="cta">
              <a className="btn primary" href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener"><GitHub /> github.com/mzrox</a>
              <a className="btn" href={profile.cv} target="_blank" rel="noopener"><Download /> Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <footer><div className="wrap"><span>© 2026 {profile.name}</span><span>Lahore · <Clock /></span></div></footer>
    </main>
  );
}
