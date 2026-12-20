// Mirrors the spring values in doc 05, section 2.
export const springs = {
  soft: { type: "spring", stiffness: 220, damping: 26, mass: 1 },
  snappy: { type: "spring", stiffness: 380, damping: 30, mass: 0.8 },
} as const;
