import { useEffect } from 'react';
import Lenis from 'lenis';

export function SmoothScroll() {
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Disable smooth scroll on mobile devices and for users who prefer reduced motion
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (prefersReducedMotion || isMobile) {
      // Use native scroll on mobile and for reduced motion users
      return;
    }
    
    // Ensure html has relative positioning for Lenis
    document.documentElement.style.position = 'relative';
    
    // Initialize Lenis smooth scroll (Desktop only)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false, // Disabled for mobile compatibility
      touchMultiplier: 2,
      infinite: false,
    });

    // Animation loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.destroy();
      document.documentElement.style.position = '';
    };
  }, []);

  return null;
}