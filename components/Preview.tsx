import type { Preview as P } from "@/lib/data";

export default function Preview({ p, alt, eager = false }: { p: P; alt: string; eager?: boolean }) {
  const img = <img src={p.src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />;
  if (p.kind === "shot")
    return (<div className="pv shot"><div className="frame"><div className="fbar"><i /><i /><i /></div>{img}</div></div>);
  return <div className="pv">{img}</div>;
}
