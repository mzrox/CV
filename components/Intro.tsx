"use client";
import { useEffect } from "react";
/** Boot overlay: shown once per visit (html.boot is set by an inline script before paint). */
export default function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("boot")) return;
    const lines = document.querySelectorAll<HTMLElement>(".boot-line");
    lines.forEach((l, i) => setTimeout(() => l.classList.add("on"), 120 + i * 170));
    const done = setTimeout(() => { root.classList.add("booted"); sessionStorage.setItem("booted", "1"); setTimeout(() => root.classList.remove("boot"), 900); }, 120 + lines.length * 170 + 420);
    return () => clearTimeout(done);
  }, []);
  return (
    <div className="boot-screen" aria-hidden>
      <div className="boot-inner">
        <div className="boot-line">[ ok ] mounting /profile</div>
        <div className="boot-line">[ ok ] loading 46 projects</div>
        <div className="boot-line">[ ok ] linking voice · rag · agents</div>
        <div className="boot-line">[ ok ] gold_medal.verify() → true</div>
        <div className="boot-line big">muzammil<span>.tahir</span></div>
      </div>
    </div>
  );
}
