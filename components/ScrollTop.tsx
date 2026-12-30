"use client";
import { useLayoutEffect } from "react";

/** A project page always opens at the top, whatever the previous page's scroll position was. */
export default function ScrollTop() {
  useLayoutEffect(() => {
    const html = document.documentElement, prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
    (window as unknown as { __lenis?: { scrollTo(y: number, o: { immediate: boolean }): void } }).__lenis?.scrollTo(0, { immediate: true });
  }, []);
  return null;
}
