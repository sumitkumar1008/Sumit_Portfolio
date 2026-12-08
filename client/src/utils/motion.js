export const SPRING = {
  type: "spring",
  stiffness: 260,
  damping: 22,
};

export const DURATION = {
  fast: 0.18,
  normal: 0.3,
  reveal: 0.45,
};

export const canHoverFine = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
