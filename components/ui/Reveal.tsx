"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Direction the element travels from. */
  from?: "up" | "start" | "end" | "none";
  delay?: number;
  amount?: number;
  as?: "div" | "section" | "li" | "article";
};

const offsets = { up: { y: 28 }, start: { x: -36 }, end: { x: 36 }, none: {} };

/** Fade-in on first scroll into view. Used sparingly on headings and feature images. */
export function Reveal({ children, className, from = "up", delay = 0, amount = 0.25, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const variants: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, ...offsets[from] },
    show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay } },
  };
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount }} variants={variants}>
      {children}
    </Comp>
  );
}
