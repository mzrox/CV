import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Motion from "@/components/Motion";
import Scramble from "@/components/Scramble";
import ScrollTop from "@/components/ScrollTop";
import Projects from "@/components/Projects";
import { ArrowLeft, GitHub } from "@/components/icons";
import { profile, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "All projects",
  description: `All ${projects.length} projects: AI systems, open source, full-stack apps, client automation and design.`,
};

export default function AllProjects() {
  const shots = projects.filter((p) => p.preview.kind === "shot").length;
  const open = projects.filter((p) => p.repo).length;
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
            <Link className="back" href="/"><ArrowLeft /> Home</Link>
            <span className="mono">{projects.length} projects</span>
          </div>
          <h1><Scramble text="All projects" /></h1>
          <p className="pp-tag">Everything I&apos;ve built, from production AI to small tools. Pick a group or open any project for screenshots and details.</p>
          <div className="pp-actions">
            <a className="btn" href={profile.github} target="_blank" rel="noopener"><GitHub /> GitHub</a>
          </div>
          <dl className="pp-facts">
            <div><dt>Projects</dt><dd>{projects.length}</dd></div>
            <div><dt>With real screenshots</dt><dd>{shots}</dd></div>
            <div><dt>Open source</dt><dd>{open}</dd></div>
            <div><dt>Building since</dt><dd>2017</dd></div>
          </dl>
        </div>
      </header>
      <section className="allp"><div className="wrap"><Projects all /></div></section>
      <footer><div className="wrap"><span>© 2026 {profile.name}</span><Link href="/">Home</Link></div></footer>
    </main>
  );
}
