import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Motion from "@/components/Motion";
import Gallery from "@/components/Gallery";
import Scramble from "@/components/Scramble";
import { ArrowLeft, GitHub } from "@/components/icons";
import ScrollTop from "@/components/ScrollTop";
import { groups, profile, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const img = p.preview.kind === "shot" ? [{ url: p.preview.src }] : undefined;
  return { title: p.title, description: p.tagline, openGraph: { title: p.title, description: p.tagline, images: img } };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const grp = groups.find((g) => g.key === p.group)!;
  const images = [p.preview, ...(p.gallery || [])];
  const real = images.filter((g) => g.kind === "shot").length;
  const facts: [string, string][] = [
    ["Category", grp.title],
    ["Code", p.repo ? "Open source" : p.note?.toLowerCase().includes("private") ? "Private" : "Not public"],
    ["Screens", real ? `${real} real screenshot${real > 1 ? "s" : ""}` : "Illustration"],
    ["Stack", `${p.stack.length} tools`],
  ];
  return (
    <main className="pp">
      <ScrollTop />
      <Motion />
      <Reveal />
      <div className="progress" aria-hidden><i /></div>
      <div className="cursor" aria-hidden />
      <Nav home={false} />

      <header className="pp-head">
        <div className="wrap">
          <div className="pp-crumbs">
            <Link className="back" href="/#projects"><ArrowLeft /> All projects</Link>
            <span className="mono">{pad(i + 1)} / {pad(projects.length)}</span>
          </div>
          <h1><Scramble text={p.title} /></h1>
          <p className="pp-tag">{p.tagline}</p>
          <div className="pp-actions">
            {p.flagship && <span className="flag">flagship</span>}
            {p.repo && <a className="btn primary" href={p.repo} target="_blank" rel="noopener"><GitHub /> View the code</a>}
            {p.note && <span className="pp-note">{p.note}</span>}
          </div>
          <dl className="pp-facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </header>

      <section className="pp-gal">
        <div className="wrap"><Gallery images={images} title={p.title} /></div>
      </section>

      <section className="pp-body">
        <div className="wrap pp-cols">
          <article className="rv">
            <h2>What it is</h2>
            <p className="pp-sum">{p.summary}</p>
            <h2>What I built</h2>
            <ul className="pp-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
          <aside className="pp-side rv">
            <div className="card">
              <h3>Built with</h3>
              <div className="tags">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </div>
            {p.preview.kind === "art" && (
              <div className="card pp-art"><p>The image is an illustration of what this project does{p.note ? ", because the code and data belong to a client" : ""}. Happy to walk through it on a call.</p></div>
            )}
            <a className="card pp-ask spot" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(`About ${p.title}`)}`} target="_blank" rel="noopener"><span>Want to know more about this one?</span><b>Get in touch →</b></a>
          </aside>
        </div>
      </section>

      <nav className="pp-next wrap" aria-label="More projects">
        {[["Previous", prev], ["Next", next]].map(([lab, q]) => {
          const x = q as typeof p;
          return (
            <Link key={lab as string} className="card spot" href={`/projects/${x.slug}`}>
              <img src={x.preview.src.startsWith("/shots/") ? x.preview.src.replace("/shots/", "/shots/thumbs/") : x.preview.src} alt="" loading="lazy" />
              <div><span className="mono">{lab === "Previous" ? "← Previous" : "Next →"}</span><b>{x.title}</b><em>{x.tagline}</em></div>
            </Link>
          );
        })}
      </nav>

      <footer><div className="wrap"><span>© 2026 Muhammad Muzammil Tahir</span><Link href="/">Home</Link></div></footer>
    </main>
  );
}
