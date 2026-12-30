"use client";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const LINKS = [["about", "About"], ["systems", "Work"], ["projects", "Projects"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

export default function Nav({ home = true }: { home?: boolean }) {
  const [on, setOn] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!home) return;
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);
  return (
    <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
      <a className="brand" href={home ? "#top" : "/"} aria-label="Home">MT</a>
      {LINKS.map(([id, label]) => (
        <a key={id} className={`link${on === id ? " on" : ""}`} href={home ? `#${id}` : `/#${id}`} onClick={() => setOpen(false)}>{label}</a>
      ))}
      <a className="btn primary cv" href={profile.cv} target="_blank" rel="noopener">CV</a>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
      </button>
    </nav>
  );
}
