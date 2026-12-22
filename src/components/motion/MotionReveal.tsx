import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT_QUINT, DURATION } from './motionTokens';

export interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
}

/**
 * Restrained scroll-triggered reveal.
 * Follows Emil Kowalski's rules: short distance (14-18px), crisp ease-out-quint,
 * compositor-only properties (transform + opacity), and full reduced-motion support.
 */
export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 16,
  duration = DURATION.reveal,
  once = true,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: EASE_OUT_QUINT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
