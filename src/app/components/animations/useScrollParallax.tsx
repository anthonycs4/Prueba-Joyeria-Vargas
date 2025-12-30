import { useEffect, useRef, RefObject } from 'react';

interface UseScrollParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function useScrollParallax<T extends HTMLElement>(
  options: UseScrollParallaxOptions = {}
): RefObject<T> {
  const { speed = 0.5, direction = 'up' } = options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const scrolled = window.scrollY;
      const elementTop = rect.top + scrolled;
      const windowHeight = window.innerHeight;
      
      // Calculate parallax offset
      const offset = (scrolled - elementTop + windowHeight) * speed;

      let transform = '';
      switch (direction) {
        case 'up':
          transform = `translateY(${-offset}px)`;
          break;
        case 'down':
          transform = `translateY(${offset}px)`;
          break;
        case 'left':
          transform = `translateX(${-offset}px)`;
          break;
        case 'right':
          transform = `translateX(${offset}px)`;
          break;
      }

      element.style.transform = transform;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial position

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speed, direction]);

  return ref;
}
