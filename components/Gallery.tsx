"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Preview as P } from "@/lib/data";

type Img = P & { caption?: string };
const pad = (n: number) => String(n).padStart(2, "0");
const thumb = (src: string) => (src.startsWith("/shots/") ? src.replace("/shots/", "/shots/thumbs/") : src);

/** Project screens: a large stage with a filmstrip, and a full-screen viewer (keys, swipe, click to zoom). */
export default function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const zimg = useRef<HTMLDivElement>(null);
  const n = images.length;
  const go = useCallback((d: number) => { setZoom(false); setCur((c) => (c + d + n) % n); }, [n]);
  const show = (i: number) => { setCur(i); setZoom(false); };

  // open / close the native dialog; pause smooth scrolling underneath
  useEffect(() => {
    const d = dlg.current; if (!d) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open && !d.open) { d.showModal(); lenis?.stop(); document.documentElement.classList.add("lb-open"); }
    if (!open && d.open) d.close();
    if (!open) { lenis?.start(); document.documentElement.classList.remove("lb-open"); }
  }, [open]);

  // keyboard: arrows anywhere on the page while the viewer is open
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, go]);

  // keep the active thumbnail in view
  useEffect(() => {
    strip.current?.querySelector<HTMLElement>(`[data-i="${cur}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    dlg.current?.querySelector<HTMLElement>(`.lb-thumbs [data-i="${cur}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    // warm the neighbours so stepping through is instant
    [1, -1].forEach((d) => { const im = new Image(); im.src = images[(cur + d + n) % n].src; });
  }, [cur, images, n]);

  // swipe on touch screens
  const sx = useRef<number | null>(null);
  const down = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") sx.current = e.clientX; };
  const up = (e: React.PointerEvent) => { if (sx.current == null) return; const dx = e.clientX - sx.current; sx.current = null; if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1); };

  // zoom follows the pointer
  const pan = (e: React.PointerEvent) => {
    if (!zoom || !zimg.current) return;
    const r = zimg.current.getBoundingClientRect();
    zimg.current.style.setProperty("--ox", `${((e.clientX - r.left) / r.width) * 100}%`);
    zimg.current.style.setProperty("--oy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const im = images[cur];
  return (
    <div className="gal">
      <div className="gal-stage card" onPointerDown={down} onPointerUp={up}>
        <button className="gal-open" onClick={() => setOpen(true)} aria-label={`Open ${title} screen ${cur + 1} full size`}>
          <div className={`pv${im.kind === "shot" ? " shot" : ""}`}>
            {im.kind === "shot"
              ? <div className="frame"><div className="fbar"><i /><i /><i /></div><img key={im.src} src={im.src} alt={im.caption || `${title} screen ${cur + 1}`} className="fade" /></div>
              : <img key={im.src} src={im.src} alt={im.caption || `${title} illustration`} className="fade" />}
          </div>
          <span className="gal-hint"><Expand /> Expand</span>
        </button>
        {n > 1 && <>
          <button className="gal-nav prev" onClick={() => go(-1)} aria-label="Previous screen"><Chev d="l" /></button>
          <button className="gal-nav next" onClick={() => go(1)} aria-label="Next screen"><Chev d="r" /></button>
        </>}
      </div>
      <div className="gal-cap"><span className="mono"><b>{pad(cur + 1)}</b> / {pad(n)}</span><span>{im.caption || (im.kind === "art" ? "Illustration of what the project does" : "")}</span></div>
      {n > 1 && (
        <div className="gal-strip" ref={strip}>
          {images.map((g, i) => (
            <button key={g.src} data-i={i} className={i === cur ? "on" : ""} onClick={() => show(i)} aria-label={g.caption || `Screen ${i + 1}`}>
              <img src={thumb(g.src)} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}

      <dialog ref={dlg} className="lb" onClose={() => { setOpen(false); setZoom(false); }} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} data-lenis-prevent>
        <div className="lb-top">
          <span className="mono"><b>{pad(cur + 1)}</b> / {pad(n)}</span>
          <span className="lb-title">{title}{im.caption ? <em> · {im.caption}</em> : null}</span>
          <button className="lb-x" onClick={() => setOpen(false)} aria-label="Close"><X /></button>
        </div>
        <div className="lb-body" onPointerDown={down} onPointerUp={up} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          {n > 1 && <button className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous"><Chev d="l" /></button>}
          <div ref={zimg} className={`lb-img${zoom ? " z" : ""}`} onPointerMove={pan} onClick={(e) => { pan(e as unknown as React.PointerEvent); setZoom((z) => !z); }} title={zoom ? "Click to zoom out" : "Click to zoom in"}>
            {open && <img key={im.src} src={im.src} alt={im.caption || `${title} screen ${cur + 1}`} className="fade" />}
          </div>
          {n > 1 && <button className="lb-nav next" onClick={() => go(1)} aria-label="Next"><Chev d="r" /></button>}
        </div>
        {n > 1 && (
          <div className="lb-thumbs">
            {images.map((g, i) => (
              <button key={g.src} data-i={i} className={i === cur ? "on" : ""} onClick={() => show(i)} aria-label={g.caption || `Screen ${i + 1}`}>
                <img src={thumb(g.src)} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
}

const Chev = ({ d }: { d: "l" | "r" }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg>);
const X = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>);
const Expand = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>);
