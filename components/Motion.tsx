"use client";
import { useEffect } from "react";

/** Smooth scroll (Lenis) + every scroll-driven effect (GSAP ScrollTrigger) + cursor glow + card spotlights. */
export default function Motion() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let off = () => {};
    (async () => {
      const [{ gsap }, { ScrollTrigger }, Lenis] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis").then((m) => m.default)]);
      gsap.registerPlugin(ScrollTrigger);
      const lenis = still ? null : new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
      if (lenis) {
        (window as unknown as { __lenis?: unknown }).__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      }
      const bar = document.querySelector<HTMLElement>(".progress i");
      const hudName = document.querySelector<HTMLElement>(".hud .name");
      const hudPct = document.querySelector<HTMLElement>(".hud .pct");
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { if (bar) bar.style.transform = `scaleX(${s.progress})`; if (hudPct) hudPct.textContent = String(Math.round(s.progress * 100)).padStart(3, "0"); } });

      if (!still) {
        // statement: words light up as you scroll
        document.querySelectorAll<HTMLElement>(".statement").forEach((st) => {
          gsap.fromTo(st.querySelectorAll(".w"), { opacity: 0.12 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: st, start: "top 80%", end: "bottom 45%", scrub: true } });
        });
        // timeline line draws itself
        const line = document.querySelector<HTMLElement>(".xline i");
        if (line) gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".xp", start: "top 70%", end: "bottom 60%", scrub: true } });
        document.querySelectorAll<HTMLElement>(".xrow").forEach((r) => ScrollTrigger.create({ trigger: r, start: "top 62%", onEnter: () => r.classList.add("lit"), onLeaveBack: () => r.classList.remove("lit") }));
        // horizontal showcase (desktop)
        const mm = gsap.matchMedia();
        mm.add("(min-width: 1021px)", () => {
          const wrap = document.querySelector<HTMLElement>(".show-pin"), track = document.querySelector<HTMLElement>(".show-track");
          if (!wrap || !track) return;
          const dist = () => track.scrollWidth - window.innerWidth + 80;
          const cards = Array.from(track.children) as HTMLElement[];
          const imgs = cards.map((c) => c.querySelector<HTMLElement>(".pv img"));
          const count = document.querySelector<HTMLElement>(".show-count b");
          // positions are measured once per refresh, never per frame (no layout reads while scrolling)
          let centres: number[] = [];
          const measure = () => { centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2); };
          // the whole track leans into the direction of travel (one layer, not twelve)
          const skew = gsap.quickTo(track, "skewX", { duration: 0.45, ease: "power3" });
          const setX = gsap.quickSetter(track, "x", "px");
          let settle: ReturnType<typeof setTimeout> | undefined, shown = -1;
          const st = ScrollTrigger.create({
            trigger: wrap, pin: true, anticipatePin: 1, start: "top top", end: () => `+=${dist()}`, invalidateOnRefresh: true,
            onRefresh: measure,
            onUpdate: (s) => {
              const x = -dist() * s.progress; setX(x);
              const n = Math.min(cards.length, 1 + Math.floor(s.progress * cards.length));
              if (count && n !== shown) { shown = n; count.textContent = String(n).padStart(2, "0"); }
              const mid = innerWidth / 2, w = innerWidth;
              centres.forEach((c, i) => { const o = (c + x - mid) / w; const im = imgs[i]; if (im && o > -1.2 && o < 1.2) im.style.translate = `${(-o * 4).toFixed(2)}% 0`; });
              skew(gsap.utils.clamp(-5, 5, s.getVelocity() / -320));
              clearTimeout(settle); settle = setTimeout(() => skew(0), 80);
            },
          });
          measure();
          return () => { st.kill(); clearTimeout(settle); gsap.set(track, { x: 0, skewX: 0 }); imgs.forEach((im) => im && (im.style.translate = "")); };
        });
        // parallax on hero copy
        if (document.querySelector(".hero")) {
          gsap.to(".hero-copy", { yPercent: -18, opacity: 0.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
          gsap.to(".holo", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        }
      }

      // created after the pinned showcase so their positions include its scroll length
      document.querySelectorAll<HTMLElement>("[data-hud]").forEach((sec) => ScrollTrigger.create({ trigger: sec, start: "top 55%", end: "bottom 55%", onToggle: (s) => { if (s.isActive && hudName) hudName.textContent = sec.dataset.hud || ""; } }));

      // cursor glow + spotlights + tilt (fine pointers only)
      const fine = window.matchMedia("(pointer: fine)").matches;
      const dot = document.querySelector<HTMLElement>(".cursor");
      let cx = innerWidth / 2, cy = innerHeight / 2, x = cx, y = cy, raf = 0;
      let mag: HTMLElement | null = null;
      const move = (e: PointerEvent) => {
        cx = e.clientX; cy = e.clientY;
        const s = (e.target as HTMLElement)?.closest?.(".spot") as HTMLElement | null;
        if (s) { const r = s.getBoundingClientRect(); s.style.setProperty("--mx", `${e.clientX - r.left}px`); s.style.setProperty("--my", `${e.clientY - r.top}px`); }
        if (dot) dot.classList.toggle("hot", !!(e.target as HTMLElement)?.closest?.("a,button,.pcard"));
        // buttons lean toward the cursor
        const b = still ? null : ((e.target as HTMLElement)?.closest?.(".btn") as HTMLElement | null);
        if (mag && mag !== b) { mag.style.translate = ""; mag = null; }
        if (b) { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.38).toFixed(1)}px`; mag = b; }
        const holo = document.querySelector<HTMLElement>(".holo-card");
        if (holo && !still) { const r = holo.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          if (Math.abs(px) < 1.2 && Math.abs(py) < 1.2) { holo.style.setProperty("--rx", `${-py * 9}deg`); holo.style.setProperty("--ry", `${px * 11}deg`); holo.style.setProperty("--sx", `${(px + 0.5) * 100}%`); } }
      };
      const loop = () => { x += (cx - x) * 0.18; y += (cy - y) * 0.18; if (dot) dot.style.transform = `translate3d(${x}px, ${y}px, 0)`; raf = requestAnimationFrame(loop); };
      if (fine) { window.addEventListener("pointermove", move, { passive: true }); if (dot && !still) { document.documentElement.classList.add("has-cursor"); loop(); } }
      requestAnimationFrame(() => ScrollTrigger.refresh());
      off = () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); ScrollTrigger.getAll().forEach((t) => t.kill()); lenis?.destroy(); };
    })();
    return () => off();
  }, []);
  return null;
}
