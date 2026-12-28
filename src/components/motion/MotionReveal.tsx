import type { ReactNode } from 'react';
import { m, type TargetAndTransition } from 'motion/react';
import { EASE_EDITORIAL, MOTION_DURATIONS, VIEWPORT_ONCE } from '@/lib/motion';

type Direction = 'up' | 'down' | 'left' | 'right' | 'scale';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  duration?: number;
}

const initialMap: Record<Direction, TargetAndTransition> = {
  up: { opacity: 0, y: 22 },
  down: { opacity: 0, y: -22 },
  left: { opacity: 0, x: -24 },
  right: { opacity: 0, x: 24 },
  scale: { opacity: 0, scale: 0.96 },
};

const targetMap: Record<Direction, TargetAndTransition> = {
  up: { opacity: 1, y: 0 },
  down: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
};

export function MotionReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = MOTION_DURATIONS.reveal,
}: MotionRevealProps) {
  return (
    <m.div
      initial={initialMap[direction]}
      whileInView={targetMap[direction]}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
