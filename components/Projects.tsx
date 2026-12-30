"use client";
import { useState } from "react";
import Link from "next/link";
import { groups, projects, type Project } from "@/lib/data";
import Preview from "./Preview";
import { Arrow } from "./icons";

export function Card({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}`} className="card pcard spot rv">
      <Preview p={p.preview} alt={`${p.title} preview`} small />
      <div className="pbody">
        <h3>{p.title}</h3>
        <p>{p.tagline}</p>
        <div className="tags">{p.stack.slice(0, 4).map((s) => <span key={s} className="tag">{s}</span>)}</div>
        <span className="more">{p.repo ? "Details & code" : "Details"} <Arrow /></span>
      </div>
    </Link>
  );
}

export default function Projects({ all = false }: { all?: boolean }) {
  const rest = groups.filter((g) => all || g.key !== "ai");
  const [g, setG] = useState<"all" | Project["group"]>("all");
  const shown = rest.filter((x) => g === "all" || x.key === g);
  const count = projects.filter((p) => all || p.group !== "ai").length;
  return (
    <>
      <div className="filters rv" role="tablist" aria-label="Filter projects">
        <button className={g === "all" ? "on" : ""} onClick={() => setG("all")}>All<span className="n">{count}</span></button>
        {rest.map((x) => (
          <button key={x.key} className={g === x.key ? "on" : ""} onClick={() => setG(x.key)}>{x.title}<span className="n">{projects.filter((p) => p.group === x.key).length}</span></button>
        ))}
      </div>
      {shown.map((grp) => {
        const list = projects.filter((p) => p.group === grp.key);
        return (
          <div key={grp.key}>
            <div className="grp rv"><h3>{grp.title}</h3><span className="count">{list.length}</span><span>{grp.sub}</span></div>
            <div className="grid">{list.map((p) => <Card key={p.slug} p={p} />)}</div>
          </div>
        );
      })}
    </>
  );
}
