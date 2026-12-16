"use client";

import { motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";

type LoopKind = "float" | "wobble" | "pop";

const LOOPS: Record<LoopKind, { animate: TargetAndTransition; duration: number }> = {
  float: { animate: { y: [0, -14, 0] }, duration: 6 },
  wobble: { animate: { rotate: [-2.5, 2.5, -2.5] }, duration: 5 },
  pop: { animate: { scale: [1, 1.07, 1] }, duration: 2.4 },
};

type LoopProps = { kind: LoopKind; delay?: number; tag?: "div" | "span"; className?: string; children?: ReactNode };

/** Endless gentle motion (float / wobble / pop). Stays still for people who prefer reduced motion. */
export function Loop({ kind, delay = 0, tag = "div", className, children }: LoopProps) {
  const reduced = useReducedMotion();
  const { animate, duration } = LOOPS[kind];
  const Tag = tag === "span" ? motion.span : motion.div;
  return (
    <Tag className={className} animate={reduced ? undefined : animate} transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}>
      {children}
    </Tag>
  );
}
