"use client";
import { useEffect, useState } from "react";

export default function Typing({ lines }: { lines: string[] }) {
  const [text, setText] = useState(lines[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, k = lines[0].length, del = true, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = lines[i];
      if (del) {
        k--; setText(s.slice(0, k));
        if (k <= 0) { del = false; i = (i + 1) % lines.length; }
        t = setTimeout(tick, 22);
      } else {
        const n = lines[i]; k++; setText(n.slice(0, k));
        if (k >= n.length) { del = true; t = setTimeout(tick, 1900); } else t = setTimeout(tick, 48);
      }
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, [lines]);
  return (<p className="typing" aria-label={lines.join(", ")}><span className="p">$</span><span aria-hidden>{text}</span><span className="caret" aria-hidden /></p>);
}
