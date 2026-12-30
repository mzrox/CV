"use client";
import { createElement, useEffect, useRef } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#%&01ABCDEFXYZ";
/** Text that decodes into place the first time it scrolls into view. Server renders the real text. */
export default function Scramble({ text, as = "span", className, delay = 0 }: { text: string; as?: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const run = () => {
      const start = performance.now() + delay, dur = 650 + text.length * 18;
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / dur));
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === " " || p * text.length * 1.25 > i + 2) out += ch;
          else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (p < 1) raf = requestAnimationFrame(tick); else el.textContent = text;
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text, delay]);
  return createElement(as, { ref, className, "aria-label": text }, text);
}
