import type { Variants, Transition } from "framer-motion";

/* Eased easing tuned to the design system */
const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const transitions = {
  base: { duration: 0.5, ease: easeOutExpo } as Transition,
  fast: { duration: 0.32, ease: easeOutExpo } as Transition,
  slow: { duration: 0.7, ease: easeOutExpo } as Transition,
  spring: { type: "spring", stiffness: 360, damping: 30 } as Transition,
};

/* ── Entrance variants ── */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: transitions.fast },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: transitions.fast },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  show: { opacity: 1, y: 0, transition: transitions.fast },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: transitions.fast },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: transitions.fast },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: transitions.fast },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 12 },
  show: { opacity: 1, filter: "blur(0px)", y: 0, transition: transitions.slow },
};

/* ── Stagger containers ── */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

export const staggerFast: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

/* ── Micro-interactions (use as whileHover / whileTap) ── */
export const hoverLift = {
  rest: { y: 0 },
  hover: { y: -4, transition: transitions.fast },
};

export const tapScale = { scale: 0.97 };

/* Eased viewport config for scroll reveals */
export const viewportOnce = { once: true, margin: "-80px" } as const;
