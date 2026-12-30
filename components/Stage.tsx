"use client";
import { useEffect, useRef } from "react";

/**
 * One particle system that lives behind the whole page and changes form as you scroll:
 * sphere (intro) → voice waveform (about) → neural network (AI systems) → galaxy (projects)
 * → medal star (experience) → "hi." (contact).
 * Every particle has its own delay, so forms dissolve and rebuild instead of cross-fading.
 * The cursor pushes particles away, a click sends a shockwave, fast scrolling shakes them.
 * Paused when the tab is hidden; a single still frame per scroll for reduced motion.
 */
const FORMS = ["sphere", "voice", "network", "galaxy", "medal", "hello"];
const ANCHORS = [".hero", "#about", "#systems", "#projects", "#experience", "#contact"];

function shapes(N: number, word: Float32Array) {
  const rnd = mulberry(7);
  const out = Array.from({ length: 6 }, () => new Float32Array(N * 3));
  const aR = new Float32Array(N * 4);
  const g = () => { let s = 0; for (let k = 0; k < 4; k++) s += rnd(); return (s - 2) / 2; }; // ~gaussian

  // 0 sphere
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
    out[0].set([Math.cos(t) * r * 1.7, y * 1.7, Math.sin(t) * r * 1.7], i * 3);
  }
  // 1 voice orb: radial bars; (angle, length fraction) — the shader sets each bar's length from a live "voice"
  const BARS = 96;
  for (let i = 0; i < N; i++) {
    const a = ((i % BARS) / BARS) * Math.PI * 2 + (rnd() - 0.5) * 0.012;
    out[1].set([a, Math.pow(rnd(), 0.8), (rnd() - 0.5) * 0.08], i * 3);
  }
  // 2 neural network: layers of nodes, particles clustered on nodes and streaming along edges
  const layers = [4, 6, 7, 6, 3], nodes: number[][][] = [];
  layers.forEach((n, l) => {
    const x = (l / (layers.length - 1) - 0.5) * 5.2;
    nodes.push(Array.from({ length: n }, (_, k) => [x, ((k + 0.5) / n - 0.5) * (n * 0.52), (rnd() - 0.5) * 1.1]));
  });
  const edges: [number[], number[], number][] = [];
  for (let l = 0; l < layers.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) if (rnd() < 0.62) edges.push([a, b, rnd()]);
  const allNodes = nodes.flat();
  // 3 galaxy: three spiral arms, flat disc (tilted in the shader)
  // 4 star: extruded five-point star
  const star: number[][] = [];
  for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 0.62 : 1.5; star.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const W = word.length / 2;

  for (let i = 0; i < N; i++) {
    let s = -1, ph = rnd();
    // network
    if (rnd() < 0.34) {
      const n = allNodes[Math.floor(rnd() * allNodes.length)];
      out[2].set([n[0] + g() * 0.11, n[1] + g() * 0.11, n[2] + g() * 0.11], i * 3);
    } else {
      const [a, b, p] = edges[Math.floor(rnd() * edges.length)];
      s = rnd(); ph = p;
      out[2].set([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s], i * 3);
    }
    // galaxy
    const arm = Math.floor(rnd() * 3), rr = 0.15 + Math.pow(rnd(), 0.7) * 3.9, ang = (arm * Math.PI * 2) / 3 + rr * 1.15 + g() * 0.32;
    out[3].set([Math.cos(ang) * rr, g() * 0.16 * (1.2 - rr / 4.2), Math.sin(ang) * rr], i * 3);
    // star: outline 45%, faces 40%, side walls 15%
    const q = rnd(), z = rnd() < 0.5 ? -0.22 : 0.22;
    if (q < 0.45) {
      const k = Math.floor(rnd() * 10), a = star[k], b = star[(k + 1) % 10], u = rnd();
      out[4].set([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z], i * 3);
    } else if (q < 0.85) {
      const k = Math.floor(rnd() * 10), a = star[k], b = star[(k + 1) % 10];
      let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
      out[4].set([a[0] * u + b[0] * v, a[1] * u + b[1] * v, z], i * 3);
    } else {
      const k = Math.floor(rnd() * 10), a = star[k], b = star[(k + 1) % 10], u = rnd();
      out[4].set([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (rnd() - 0.5) * 0.44], i * 3);
    }
    // word
    const w = Math.floor(rnd() * W);
    out[5].set([word[w * 2] + (rnd() - 0.5) * 0.02, word[w * 2 + 1] + (rnd() - 0.5) * 0.02, (rnd() - 0.5) * 0.18], i * 3);
    aR.set([rnd(), rnd(), s, ph], i * 4);
  }
  return { out, aR };
}

function mulberry(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/** Sample the filled pixels of a word drawn in the page font; returns xy pairs in world units. */
function sampleWord(text: string, width: number) {
  const c = document.createElement("canvas"), W = 520, H = 240;
  c.width = W; c.height = H;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  const fam = getComputedStyle(document.body).fontFamily;
  x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = `800 200px ${fam}`;
  x.fillText(text, W / 2, H / 2 + 8);
  const d = x.getImageData(0, 0, W, H).data, pts: number[] = [];
  for (let j = 0; j < H; j += 2) for (let i = 0; i < W; i += 2) if (d[(j * W + i) * 4 + 3] > 140) pts.push(((i / W) - 0.5) * width, -((j / H) - 0.5) * width * (H / W));
  return new Float32Array(pts.length ? pts : [0, 0]);
}

const VERT = /* glsl */ `
attribute vec3 p0; attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute vec3 p4; attribute vec3 p5;
attribute vec4 aR;
uniform float uT, uM, uBirth, uVel, uSize, uDim;
uniform vec3 uOff[6];
uniform vec2 uMouse;
uniform vec3 uClick;
varying vec3 vC; varying float vA;

vec3 rY(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z); }
vec3 rX(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z); }
float w(float k, float x){ return 1.0 - step(0.5, abs(k - x)); }
vec3 turb(vec3 p){ return vec3(sin(p.y*1.9+p.z*1.3), sin(p.z*1.7+p.x*2.1), sin(p.x*1.5+p.y*1.8)); }

void main(){
  float t = uT;
  const vec3 A = vec3(1.0,.357,.227); const vec3 G = vec3(.95,.76,.31); const vec3 L = vec3(1.0,.93,.78);

  // 0 sphere, breathing
  float n = sin(p0.x*2.6+t*.7)*sin(p0.y*2.9+t*.55)*sin(p0.z*2.3+t*.45);
  vec3 s0 = rY(p0*(1.0+n*.14), t*.08) + uOff[0];
  vec3 c0 = mix(A, G, smoothstep(-1.4,1.6,p0.y)); float a0 = .35+.65*(n*.5+.5);

  // 1 voice orb: bar lengths follow a speech-like envelope (whole multiples of the angle keep it seamless)
  float th = p1.x;
  float env = .55*abs(sin(th*3.+t*2.3)) + .35*abs(sin(th*5.-t*3.1)) + .25*abs(sin(th*11.+t*5.2));
  float talk = .3 + .7*abs(sin(t*1.1)*sin(t*.37+1.0));
  float rr = .62 + p1.y*(.06 + .62*env*talk);
  vec3 s1 = rX(rY(vec3(cos(th)*rr, sin(th)*rr, p1.z), sin(t*.3)*.35), .18) + uOff[1];
  vec3 c1 = mix(A, G, smoothstep(.3, 1.0, p1.y)); float a1 = .75 + .25*p1.y;
  // 2 network, with signals running along the edges
  vec3 s2 = rX(rY(p2, sin(t*.21)*.45), sin(t*.17)*.12) + uOff[2];
  float edge = step(0.0, aR.z);
  float pulse = edge * smoothstep(.07, .0, abs(fract(t*.42 + aR.w) - aR.z));
  vec3 c2 = mix(mix(L, A*.9, edge), G*1.2, pulse); float a2 = mix(.42, .34, edge) + pulse*.9;

  // 3 galaxy, tilted disc turning slowly
  vec3 s3 = rX(rY(p3, t*.05), 1.08) + uOff[3];
  vec3 c3 = mix(A, vec3(.85,.86,.95), smoothstep(.6, 3.6, length(p3.xz))); float a3 = .55;

  // 4 medal star, spinning
  vec3 s4 = rX(rY(p4*.62, sin(t*.7)*.85), sin(t*.5)*.15) + uOff[4];
  vec3 c4 = mix(G, L, smoothstep(.6, 1.5, length(p4.xy))); float a4 = .95;

  // 5 word
  vec3 s5 = rY(p5, sin(t*.6)*.2) + uOff[5];
  vec3 c5 = mix(A, G, smoothstep(-1.6, 1.6, p5.x + p5.y*.5)); float a5 = 1.0;

  float fi = floor(uM), f = uM - fi;
  float d = aR.x*.42;
  float e = smoothstep(d, d + .58, f);
  vec3 PA = s0*w(0.,fi)+s1*w(1.,fi)+s2*w(2.,fi)+s3*w(3.,fi)+s4*w(4.,fi)+s5*w(5.,fi);
  vec3 PB = s0*w(0.,fi+1.)+s1*w(1.,fi+1.)+s2*w(2.,fi+1.)+s3*w(3.,fi+1.)+s4*w(4.,fi+1.)+s5*w(5.,fi+1.);
  vec3 CA = c0*w(0.,fi)+c1*w(1.,fi)+c2*w(2.,fi)+c3*w(3.,fi)+c4*w(4.,fi)+c5*w(5.,fi);
  vec3 CB = c0*w(0.,fi+1.)+c1*w(1.,fi+1.)+c2*w(2.,fi+1.)+c3*w(3.,fi+1.)+c4*w(4.,fi+1.)+c5*w(5.,fi+1.);
  float AA = a0*w(0.,fi)+a1*w(1.,fi)+a2*w(2.,fi)+a3*w(3.,fi)+a4*w(4.,fi)+a5*w(5.,fi);
  float AB = a0*w(0.,fi+1.)+a1*w(1.,fi+1.)+a2*w(2.,fi+1.)+a3*w(3.,fi+1.)+a4*w(4.,fi+1.)+a5*w(5.,fi+1.);
  if (fi >= 5.0) { PB = PA; CB = CA; AB = AA; }

  vec3 pos = mix(PA, PB, e);
  float tr = sin(3.14159*e);
  pos += turb(pos*.9 + t*.35 + aR.y*6.0) * tr * (.55 + aR.y*.9);
  pos.y += uVel * (aR.y - .5) * .9;
  pos.x += uVel * (aR.x - .5) * .3;

  // birth: particles fly in from far away and settle, each on its own clock
  vec3 far = normalize(vec3(aR.x-.5, aR.y-.5, aR.w-.5) + 1e-3) * (6.0 + aR.y*5.0);
  float b = smoothstep(aR.x*.55, aR.x*.55 + .45, uBirth);
  pos = mix(far, pos, b);

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vec2 dm = wp.xy - uMouse; float dl = length(dm);
  wp.xy += dm/(dl+1e-3) * .5 * exp(-dl*dl*2.4);
  float ct = uClick.z; vec2 dc = wp.xy - uClick.xy; float cd = length(dc);
  wp.xy += dc/(cd+1e-3) * .55 * exp(-pow((cd - ct*4.2)*2.6, 2.0)) * exp(-ct*1.5);

  vec4 mv = viewMatrix * wp;
  gl_PointSize = uSize * (1.0/-mv.z) * (.7 + aR.y*.6) * (1.0 + tr*.4);
  vC = mix(CA, CB, e);
  vA = mix(AA, AB, e) * b * uDim;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform float uFadeW;
varying vec3 vC; varying float vA;
void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if (d > .5) discard;
  float fade = uFadeW > 0.0 ? mix(.45, 1.0, smoothstep(0.0, uFadeW, gl_FragCoord.x)) : 1.0;
  gl_FragColor = vec4(vC, (1.0 - d*2.0) * vA * fade); }`;

export default function Stage() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
      const el = host.current;
      if (!el || disposed) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 760;
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
      camera.position.set(0, 0, 6.2);

      const N = small ? 2600 : 5200;
      const { out, aR } = shapes(N, sampleWord("hi.", 2.1));
      const geo = new THREE.BufferGeometry();
      out.forEach((a, k) => geo.setAttribute(`p${k}`, new THREE.BufferAttribute(a, 3)));
      geo.setAttribute("position", new THREE.BufferAttribute(out[0], 3));
      geo.setAttribute("aR", new THREE.BufferAttribute(aR, 4));
      geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
      const off = Array.from({ length: 6 }, () => new THREE.Vector3());
      const U = {
        uT: { value: 0 }, uM: { value: 0 }, uBirth: { value: still ? 1 : 0 }, uVel: { value: 0 }, uDim: { value: 1 },
        uSize: { value: 24 * renderer.getPixelRatio() }, uOff: { value: off },
        uMouse: { value: new THREE.Vector2(99, 99) }, uFadeW: { value: 0 }, uClick: { value: new THREE.Vector3(99, 99, 9) },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      const pts = new THREE.Points(geo, mat);

      // orbit ring that belongs to the intro sphere only
      const R = 900, rp = new Float32Array(R * 3);
      for (let i = 0; i < R; i++) { const a = (i / R) * Math.PI * 2, rr = 2.5 + Math.sin(i * 12.9898) * 0.08; rp.set([Math.cos(a) * rr, Math.sin(i * 78.233) * 0.04, Math.sin(a) * rr], i * 3); }
      const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.BufferAttribute(rp, 3));
      const ringMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 }, uSize: { value: 17 * renderer.getPixelRatio() } },
        vertexShader: `uniform float uSize; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = uSize/-mv.z; gl_Position = projectionMatrix*mv; }`,
        fragmentShader: `uniform float uA; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor = vec4(1.0,.5,.3,(1.0-d*2.0)*uA); }`,
      });
      const ring = new THREE.Points(rg, ringMat);
      ring.rotation.set(1.15, 0, 0.35);
      const ringHolder = new THREE.Group(); ringHolder.add(ring);
      const group = new THREE.Group(); group.add(pts, ringHolder); scene.add(group);

      const tagEl = document.querySelector<HTMLElement>(".formtag b");
      const anchors = ANCHORS.map((s) => document.querySelector<HTMLElement>(s));
      const pinSec = document.querySelector<HTMLElement>("#systems");
      let frozen = false;
      let vw = 1, vh = 1, halfH = 1, halfW = 1;
      const layout = () => {
        vw = el.clientWidth; vh = el.clientHeight;
        renderer.setSize(vw, vh, false); camera.aspect = vw / vh; camera.updateProjectionMatrix();
        U.uFadeW.value = vw > 1020 ? vw * 0.48 * renderer.getPixelRatio() : 0;
        halfH = Math.tan((22.5 * Math.PI) / 180) * 6.2; halfW = halfH * camera.aspect;
        // where each form sits; on narrow screens everything centres and shrinks
        const side = Math.min(1, Math.max(0, (camera.aspect - 0.9) / 0.8));
        const sc = camera.aspect < 0.9 ? 0.62 : 1;
        const place: [number, number][] = [[0.42, 0.02], [0.78, -0.12], [0, 0.12], [0.1, 0], [0.64, 0.5], [0.66, 0.05]];
        place.forEach(([x, y], k) => off[k].set(x * halfW * side, y * halfH + (sc < 1 && k ? 0.2 : 0), 0));
        pts.scale.setScalar(sc); ringHolder.position.copy(off[0]);
      };
      layout();
      const ro = new ResizeObserver(layout); ro.observe(el);

      let tx = 99, ty = 99, mx = 0, my = 0, gx = 0, gy = 0;
      const onMove = (e: PointerEvent) => {
        tx = ((e.clientX / vw) * 2 - 1) * halfW; ty = -((e.clientY / vh) * 2 - 1) * halfH;
        gx = (e.clientX / vw - 0.5) * 0.5; gy = (e.clientY / vh - 0.5) * 0.3;
      };
      const onLeave = () => { tx = 99; ty = 99; };
      let clickAt = -10;
      const onDown = (e: PointerEvent) => { U.uClick.value.set(((e.clientX / vw) * 2 - 1) * halfW, -((e.clientY / vh) * 2 - 1) * halfH, 0); clickAt = performance.now(); };
      if (!still) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);
        window.addEventListener("pointerdown", onDown, { passive: true });
      }

      const morph = () => {
        let m = 0;
        for (let k = 1; k < anchors.length; k++) {
          const a = anchors[k]; if (!a) continue;
          m += Math.min(1, Math.max(0, (vh * 0.92 - a.getBoundingClientRect().top) / (vh * 0.6)));
        }
        return m;
      };
      let lastY = window.scrollY, vel = 0, shown = -1, raf = 0, rx = 99, ry = 99;
      const t0 = performance.now();
      // adaptive quality: if frames run slow for a while, render fewer, smaller-buffer particles
      let ema = 16, slow = 0, last = performance.now(), level = 0;
      const degrade = () => {
        level++;
        renderer.setPixelRatio(level === 1 ? 0.9 : 0.7); layout();
        geo.setDrawRange(0, Math.floor(N * (level === 1 ? 0.75 : 0.55)));
        U.uSize.value = 24 * renderer.getPixelRatio() * (level === 1 ? 1.1 : 1.25);
      };
      const frame = () => {
        // while the showcase is pinned, keep the last frame on screen and skip all GPU work
        if (pinSec && window.innerWidth > 1020) {
          const r = pinSec.getBoundingClientRect();
          const pinned = r.top <= 1 && r.bottom >= window.innerHeight - 1;
          if (pinned && frozen) { last = performance.now(); return; }
          frozen = pinned;
        }
        const now = performance.now(), t = (now - t0) / 1000;
        const dt = now - last; last = now;
        if (dt < 250) { ema += (dt - ema) * 0.05; if (ema > 22 && level < 2) { if (++slow > 45) { slow = 0; ema = 16; degrade(); } } else slow = 0; }
        const m = morph();
        U.uT.value = t; U.uM.value = m;
        if (!still) U.uBirth.value = Math.min(1, Math.max(0, (t - 0.25) / 2.6));
        const y = window.scrollY; vel += ((y - lastY) - vel) * 0.12; lastY = y;
        U.uVel.value = still ? 0 : Math.max(-1, Math.min(1, vel / 45));
        // the cursor eases in so particles part smoothly instead of jumping
        rx = tx > 90 ? 99 : rx > 90 ? tx : rx + (tx - rx) * 0.2; ry = ty > 90 ? 99 : ry > 90 ? ty : ry + (ty - ry) * 0.2;
        U.uMouse.value.set(rx, ry);
        U.uClick.value.z = (now - clickAt) / 1000;
        mx += (gx - mx) * 0.04; my += (gy - my) * 0.04;
        group.rotation.y = mx; group.rotation.x = my;
        ring.rotation.y = -t * 0.12;
        ringMat.uniforms.uA.value = Math.max(0, 1 - m * 1.6) * Math.min(1, U.uBirth.value * 1.4);
        // calmer behind the dense project grid
        U.uDim.value = 1 - 0.35 * Math.max(0, 1 - Math.abs(m - 3));
        const k = Math.round(m);
        if (k !== shown && tagEl) { shown = k; tagEl.textContent = FORMS[Math.min(5, k)]; }
        renderer.render(scene, camera);
      };
      const loop = () => { if (disposed) return; frame(); raf = requestAnimationFrame(loop); };
      let pending = false;
      const onScrollStill = () => { if (pending) return; pending = true; requestAnimationFrame(() => { pending = false; frame(); }); };
      if (still) { frame(); window.addEventListener("scroll", onScrollStill, { passive: true }); window.addEventListener("resize", onScrollStill); }
      else loop();
      el.classList.add("ready");
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect();
        window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("scroll", onScrollStill); window.removeEventListener("resize", onScrollStill);
        geo.dispose(); rg.dispose(); mat.dispose(); ringMat.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={host} className="stage" aria-hidden />;
}
