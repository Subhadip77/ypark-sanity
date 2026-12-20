"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/* Respects the user's OS reduced-motion setting everywhere in the app (doc 05, section 3). */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
