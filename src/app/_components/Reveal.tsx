"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  rotate?: number;
  scale?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  rotate = 0,
  scale = 1,
}: RevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, rotate: rotate - 4, scale: scale * 0.96 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate, scale }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
