import { easings } from "./easings";

// Durations mirror --duration-* tokens (150 / 240 / 480 / 900 ms), expressed in seconds for Motion.
export const durations = {
  fast: 0.15,
  base: 0.24,
  slow: 0.48,
  hero: 0.9,
} as const;

export const staggerStep = 0.06;

// M11 reveal: 16 px rise and fade, 500 ms, once. Never applied to paragraphs, headings or card grids.
export const revealVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easings.out },
  },
};

// M5 panel: fade and rise 6 px in 180 ms.
export const panelVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease: easings.out },
  },
  exit: {
    opacity: 0,
    y: 6,
    transition: { duration: 0.15, ease: easings.standard },
  },
};

// M6 panel: cross-fade with an 8 px shift; instant under reduced motion via MotionConfig.
export const tabPanelVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.base, ease: easings.out },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: durations.fast, ease: easings.standard },
  },
};
