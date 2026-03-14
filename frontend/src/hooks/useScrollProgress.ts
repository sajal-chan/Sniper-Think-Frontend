import { RefObject, useEffect, useState } from 'react';

/**
 * Tracks how far the user has scrolled through a specific section element.
 * Uses passive scroll listener — no scroll lag.
 * @param ref - React ref attached to the section container
 * @returns progress - number clamped between 0 and 1
 */
export const useScrollProgress = (ref: RefObject<Element>): number => {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = (): void => {
      const element = ref.current;
      if (!element) return;

      const { top, height } = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrolled = Math.max(0, windowHeight - top);
      const total = height + windowHeight;
      setProgress(Math.min(1, Math.max(0, scrolled / total)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref]);

  return progress;
};
