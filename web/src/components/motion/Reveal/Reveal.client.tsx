"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { revealVariants } from "@/lib/motion/variants";

/*
 * M11 reveal: 16 px rise and fade, 500 ms, once.
 * Allowed only for: mockups, the final CTA band and the blog post header.
 * NOT allowed for: paragraphs, headings, card grids, or as a default section wrapper (doc 05).
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </motion.div>
  );
}
