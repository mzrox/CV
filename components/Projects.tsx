"use client";
import { useState } from "react";
import Link from "next/link";
import { groups, projects, type Project } from "@/lib/data";
import Preview from "./Preview";
import { Arrow } from "./icons";

function Card({ p, size }: { p: Project; size: "hero" | "wide" | "std" }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`card pcard rv ${size === "hero" ? "hero-card" : size === "wide" ? "wide" : ""}`}>
      <Preview p={p.preview} alt={`${p.title} preview`} eager={size === "hero"} />
      <div className="pbody">
        <h3>{p.title}{p.flagship && <span className="flag">flagship</span>}</h3>
        <p>{p.tagline}</p>
        {size === "hero" && <p>{p.summary}</p>}
        <div className="tags">{p.stack.slice(0, size === "hero" ? 7 : 4).map((s) => <span key={s} className="tag">{s}</span>)}</div>
        <span className="more">{p.repo ? "Details & code" : "Details"} <Arrow /></span>
      </div>
    </Link>
  );
}

export default function Projects() {
  const [g, setG] = useState<"all" | Project["group"]>("all");
  const shown = groups.filter((x) => g === "all" || x.key === g);
  return (
    <>
      <div className="filters rv" role="tablist" aria-label="Filter projects">
        <button className={g === "all" ? "on" : ""} onClick={() => setG("all")}>All<span className="n">{projects.length}</span></button>
        {groups.map((x) => (
          <button key={x.key} className={g === x.key ? "on" : ""} onClick={() => setG(x.key)}>
            {x.title}<span className="n">{projects.filter((p) => p.group === x.key).length}</span>
          </button>
        ))}
      </div>
      {shown.map((grp) => {
        const list = projects.filter((p) => p.group === grp.key);
        return (
          <div key={grp.key}>
            <div className="grp rv"><h3>{grp.title}</h3><span className="count">{list.length}</span><span>{grp.sub}</span></div>
            <div className="grid">
              {list.map((p, i) => (
                <Card key={p.slug} p={p} size={grp.key === "ai" && i === 0 ? "hero" : grp.key === "ai" && (i === 1 || i === 2) ? "wide" : "std"} />
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}
