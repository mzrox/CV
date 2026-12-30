import type { Preview as P } from "@/lib/data";

export default function Preview({ p, alt, eager = false, small = false, mid = false }: { p: P; alt: string; eager?: boolean; small?: boolean; mid?: boolean }) {
  const sub = small ? "/shots/thumbs/" : mid ? "/shots/mid/" : "";
  const src = sub && p.src.startsWith("/shots/") ? p.src.replace("/shots/", sub) : p.src;
  const img = <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
  if (p.kind === "shot")
    return (<div className="pv shot"><div className="frame"><div className="fbar"><i /><i /><i /></div>{img}</div></div>);
  return <div className="pv">{img}</div>;
}
