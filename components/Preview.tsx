import type { Preview as P } from "@/lib/data";

export default function Preview({ p, alt, eager = false, small = false }: { p: P; alt: string; eager?: boolean; small?: boolean }) {
  const src = small && p.src.startsWith("/shots/") ? p.src.replace("/shots/", "/shots/thumbs/") : p.src;
  const img = <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
  if (p.kind === "shot")
    return (<div className="pv shot"><div className="frame"><div className="fbar"><i /><i /><i /></div>{img}</div></div>);
  return <div className="pv">{img}</div>;
}
