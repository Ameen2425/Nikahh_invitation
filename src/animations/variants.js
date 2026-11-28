// Reusable Framer Motion animation variants for Royal Emerald & Gold Nikah Invitation.
// GPU-friendly transforms (opacity, y, x, scale) with royal, unhurried easing.

export const ROYAL_EASE = [0.22, 1, 0.36, 1];

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.16,
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.75,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const fadeDown = {
  hidden: { opacity: 0, y: -22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const slideFromLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const slideFromRight = {
  hidden: { opacity: 0, x: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

export const imageReveal = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.9,
      delay,
      ease: ROYAL_EASE,
    },
  }),
};

export const buttonTapHover = {
  whileHover: { scale: 1.025, y: -1 },
  whileTap: { scale: 0.975 },
  transition: { duration: 0.2, ease: 'easeOut' },
};
