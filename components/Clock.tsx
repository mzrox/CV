"use client";
import { useEffect, useState } from "react";
export default function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--:--"}</span>;
}
