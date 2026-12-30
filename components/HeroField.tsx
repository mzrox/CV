"use client";
import { useEffect, useRef } from "react";

/** A breathing particle sphere with an orbit ring. Pauses off-screen; one still frame for reduced motion. */
export default function HeroField() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      const el = host.current;
      if (!el || disposed) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
      camera.position.set(0, 0, 6.2);

      const make = (pos: Float32Array, size: number) => {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const m = new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
          uniforms: { uTime: { value: 0 }, uScroll: { value: 0 }, uSize: { value: size * renderer.getPixelRatio() } },
          vertexShader: `uniform float uTime; uniform float uScroll; uniform float uSize; varying float vA; varying float vY;
            void main(){ vec3 p = position;
              float n = sin(p.x*2.6+uTime*.7)*sin(p.y*2.9+uTime*.55)*sin(p.z*2.3+uTime*.45);
              p *= 1.0 + n*.14 + uScroll*.9;
              vec4 mv = modelViewMatrix*vec4(p,1.0);
              gl_PointSize = uSize*(1.0/-mv.z)*(1.0+n*.6);
              vA = (.35+.65*(n*.5+.5))*(1.0-uScroll*.85); vY = position.y;
              gl_Position = projectionMatrix*mv; }`,
          fragmentShader: `varying float vA; varying float vY;
            void main(){ vec2 c = gl_PointCoord-.5; float d = length(c); if(d>.5) discard;
              vec3 a = vec3(1.0,.357,.227); vec3 b = vec3(.95,.76,.31);
              vec3 col = mix(a, b, smoothstep(-1.4,1.6,vY));
              gl_FragColor = vec4(col, (1.0-d*2.0)*vA); }`,
        });
        return new THREE.Points(g, m);
      };
      const N = window.innerWidth < 760 ? 2200 : 4200;
      const sp = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.399963;
        sp[i * 3] = Math.cos(t) * r * 1.7; sp[i * 3 + 1] = y * 1.7; sp[i * 3 + 2] = Math.sin(t) * r * 1.7;
      }
      const R = 900, rp = new Float32Array(R * 3);
      for (let i = 0; i < R; i++) {
        const a = (i / R) * Math.PI * 2, rr = 2.5 + Math.sin(i * 12.9898) * 0.08;
        rp[i * 3] = Math.cos(a) * rr; rp[i * 3 + 1] = Math.sin(i * 78.233) * 0.04; rp[i * 3 + 2] = Math.sin(a) * rr;
      }
      const sphere = make(sp, 26), ring = make(rp, 18);
      ring.rotation.x = 1.15; ring.rotation.z = 0.35;
      const group = new THREE.Group(); group.add(sphere, ring); scene.add(group);

      const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
      size();
      const ro = new ResizeObserver(size); ro.observe(el);
      let mx = 0, my = 0, tx = 0, ty = 0, visible = true, raf = 0;
      const onMove = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth - 0.5) * 0.6; ty = (e.clientY / window.innerHeight - 0.5) * 0.4; };
      window.addEventListener("pointermove", onMove, { passive: true });
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !still) loop(); });
      io.observe(el);
      const t0 = performance.now();
      const frame = () => {
        const t = (performance.now() - t0) / 1000;
        mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
        const s = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
        for (const o of [sphere, ring]) { const u = (o.material as any).uniforms; u.uTime.value = t; u.uScroll.value = s; }
        group.rotation.y = t * 0.08 + mx; group.rotation.x = my;
        ring.rotation.y = -t * 0.12;
        renderer.render(scene, camera);
      };
      const loop = () => { cancelAnimationFrame(raf); if (!visible || disposed) return; frame(); raf = requestAnimationFrame(loop); };
      if (still) frame(); else loop();
      el.classList.add("ready");
      cleanup = () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); renderer.dispose(); renderer.domElement.remove(); };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={host} className="field" aria-hidden />;
}
