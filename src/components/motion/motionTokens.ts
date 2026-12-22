// Design Engineering & Motion Tokens (inspired by emilkowalski/skills)

export const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;
export const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;
export const EASE_IN_OUT_CUBIC = [0.645, 0.045, 0.355, 1] as const;

export const DURATION = {
  fast: 0.15,
  normal: 0.22,
  moderate: 0.32,
  reveal: 0.48,
} as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export const SPRING_TAB = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 36,
  mass: 0.7,
};
