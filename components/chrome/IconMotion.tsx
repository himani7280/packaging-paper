"use client";

import { useEffect } from "react";

const HOVER_HOSTS = ".group,.die-cut,li,article,a,button,h1,h2,h3,h4,p";
const ICONS = 'svg.lucide:not([class*="group-hover"] > *)';
const WIGGLE: Keyframe[] = [
  { transform: "rotate(0) scale(1.18)" },
  { transform: "rotate(-12deg) scale(1.22)", offset: 0.25 },
  { transform: "rotate(10deg) scale(1.22)", offset: 0.75 },
  { transform: "rotate(0) scale(1.18)" },
];

const wiggle = (icon: Element) => { icon.animate(WIGGLE, { duration: 600, easing: "ease-in-out" }); };

/** Wiggles a lucide icon when it, or anything that holds it (card, row, link, heading), is hovered. */
export default function IconMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hovered = new Set<Element>();

    const onOver = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const icon = event.target.closest("svg.lucide");
      if (icon && !hovered.has(icon)) { hovered.add(icon); wiggle(icon); }
      for (let el: Element | null = event.target; el && el !== document.body; el = el.parentElement) {
        if (hovered.has(el) || !el.matches(HOVER_HOSTS)) continue;
        hovered.add(el);
        el.querySelectorAll(ICONS).forEach(wiggle);
      }
    };
    const onOut = () => {
      requestAnimationFrame(() => hovered.forEach((el) => { if (!el.matches(":hover")) hovered.delete(el); }));
    };

    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => { document.removeEventListener("mouseover", onOver); document.removeEventListener("mouseout", onOut); };
  }, []);
  return null;
}
