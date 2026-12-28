import { useEffect, useRef, useState, type ReactNode } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Controlled vertical parallax wrapper for desktop viewports.
 * Automatically disables parallax on mobile (<768px) and when
 * prefers-reduced-motion is enabled.
 */
export function ParallaxImage({
  children,
  className,
  offset = 36,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => {
      setIsDesktop(media.matches);
    };
    update();
    media.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const enableParallax = isDesktop && !shouldReduceMotion;

  return (
    <div ref={ref} className={className}>
      <m.div
        style={enableParallax ? { y } : undefined}
        className={enableParallax ? 'h-full w-full will-change-transform' : 'h-full w-full'}
      >
        {children}
      </m.div>
    </div>
  );
}
