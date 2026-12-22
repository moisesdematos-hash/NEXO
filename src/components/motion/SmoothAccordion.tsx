import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EASE_OUT_QUINT } from './motionTokens';

export interface SmoothAccordionProps {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Interruptible height accordion with opacity + height interpolation.
 */
export const SmoothAccordion: React.FC<SmoothAccordionProps> = ({
  isOpen,
  children,
  className = '',
}) => {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
