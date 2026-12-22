import React, { useEffect, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { EASE_OUT_QUINT } from './motionTokens';

export interface AnimatedNumberProps {
  value: number;
  duration?: number;
  format?: (val: number) => string;
  className?: string;
}

/**
 * Smoothly interpolated numeric readout with tabular-nums to prevent horizontal jitter.
 */
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  duration = 0.45,
  format = (v) => Math.round(v).toLocaleString('pt-PT'),
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(displayValue, value, {
      duration,
      ease: EASE_OUT_QUINT,
      onUpdate: (latest) => setDisplayValue(latest),
    });

    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, prefersReduced]);

  return <span className={`tabular-nums ${className}`}>{format(displayValue)}</span>;
};
