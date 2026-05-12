'use client';

import { useScroll, MotionValue } from 'framer-motion';

export function useScrollProgress(targetRef: React.RefObject<HTMLElement | null>): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  return scrollYProgress;
}
