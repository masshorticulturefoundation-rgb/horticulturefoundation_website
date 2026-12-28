import { stagger, type Transition, type Variants } from 'motion/react';

export const MOTION_DURATIONS = {
  micro: 0.2,
  standard: 0.4,
  reveal: 0.7,
  cinematic: 1.0,
} as const;

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const EDITORIAL_TRANSITION: Transition = {
  duration: MOTION_DURATIONS.reveal,
  ease: EASE_EDITORIAL,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: stagger(0.09, { startDelay: 0.05 }),
    },
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: EDITORIAL_TRANSITION,
  },
};

export const imageMaskVariants: Variants = {
  hidden: {
    clipPath: 'inset(12% 0% 0% 0% round 1.25rem)',
    opacity: 0,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
    opacity: 1,
    transition: {
      duration: MOTION_DURATIONS.cinematic,
      ease: EASE_EDITORIAL,
    },
  },
};
