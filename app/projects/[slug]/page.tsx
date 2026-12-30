import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Preview from "@/components/Preview";
import { ArrowLeft, GitHub } from "@/components/icons";
import { groups, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.tagline, openGraph: { title: p.title, description: p.tagline } } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const grp = groups.find((g) => g.key === p.group)!;
  return (
    <main>
      <Nav home={false} />
      <Reveal />
      <section className="ppage">
        <div className="wrap">
          <Link className="back" href="/#projects"><ArrowLeft /> All projects</Link>
          <div className="ptitle rv"><h1>{p.title}</h1>{p.flagship && <span className="flag">flagship</span>}</div>
          <p className="ptag rv">{p.tagline}</p>
          <div className="pmeta rv">
            <span className="chip strong"><span className="dot" />{grp.title}</span>
            {p.note && <span className="chip">{p.note}</span>}
            {p.repo && <a className="btn primary" style={{ height: 32, padding: "0 14px", fontSize: 13.5 }} href={p.repo} target="_blank" rel="noopener"><GitHub /> View code</a>}
          </div>
          <div className="card bigpv rv"><Preview p={p.preview} alt={`${p.title} preview`} eager /></div>
          {p.gallery && <div className="gallery">{p.gallery.map((g) => <div key={g.src} className="card rv"><Preview p={g} alt={`${p.title} screen`} /></div>)}</div>}
          <div className="pcols">
            <div className="card rv"><h2>What it is</h2><p className="sum">{p.summary}</p><ul className="list">{p.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="card rv"><h2>Built with</h2><div className="tags">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              {p.preview.kind === "art" && <p className="muted" style={{ fontSize: 13.5, marginTop: 22 }}>The image above is an illustration of what this project does{p.note ? "; the code and data are private" : ""}.</p>}
            </div>
          </div>
          <div className="nextprev">
            <Link className="card" href={`/projects/${prev.slug}`}><span>← Previous</span><b>{prev.title}</b></Link>
            <Link className="card" href={`/projects/${next.slug}`}><span>Next →</span><b>{next.title}</b></Link>
          </div>
        </div>
      </section>
      <footer><div className="wrap"><span>© 2026 Muhammad Muzammil Tahir</span><Link href="/">Home</Link></div></footer>
    </main>
  );
}
