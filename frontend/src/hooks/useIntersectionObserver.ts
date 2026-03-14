import { RefObject, useEffect, useState } from 'react';
import { IntersectionObserverOptions } from '../types';

/**
 * Detects when a referenced element enters the viewport.
 * Fires only once — unobserves after first intersection so cards never re-animate on scroll back.
 * @param ref - React ref attached to the target DOM element
 * @param options - threshold (default 0.3) and rootMargin (default '0px')
 * @returns isIntersecting - permanently true once element has entered viewport
 */
export const useIntersectionObserver = (
  ref: RefObject<Element>,
  options: IntersectionObserverOptions = {}
): boolean => {
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(element);
        }
      },
      { threshold: options.threshold ?? 0.3, rootMargin: options.rootMargin ?? '0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, options.threshold, options.rootMargin]);

  return isIntersecting;
};
