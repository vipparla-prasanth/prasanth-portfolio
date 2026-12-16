import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  children: React.ReactNode;
}

const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      return;
    }

    // Initialize Lenis with calm, academic smooth scrolling
    // Subtle elastic feel - not flashy, just refined
    lenisRef.current = new Lenis({
      duration: 1.0, // Slightly faster for academic feel
      easing: (t) => {
        // Custom easing: cubic-bezier(0.22, 1, 0.36, 1) approximation
        // Calm, natural deceleration
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      },
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9, // Slightly slower scroll for control
      touchMultiplier: 1.5,
      infinite: false,
    });

    // RAF loop for smooth 60fps animation
    function raf(time: number) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Handle anchor links for smooth navigation
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            e.preventDefault();
            lenisRef.current?.scrollTo(targetElement as HTMLElement, {
              offset: -80, // Account for fixed navbar
              duration: 1.5,
            });
          }
        }
      }
    };

    // Handle programmatic scrollTo calls
    const originalScrollTo = window.scrollTo;
    window.scrollTo = function(...args: any[]) {
      if (lenisRef.current && typeof args[0] === 'object' && args[0].behavior === 'smooth') {
        lenisRef.current.scrollTo(args[0].top || 0, { duration: 1.2 });
      } else if (lenisRef.current && typeof args[1] === 'number') {
        lenisRef.current.scrollTo(args[1], { duration: 1.2 });
      } else {
        originalScrollTo.apply(window, args as any);
      }
    };

    // Handle scrollIntoView for section navigation
    const originalScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function(options?: boolean | ScrollIntoViewOptions) {
      if (lenisRef.current && (!options || (typeof options === 'object' && options.behavior === 'smooth'))) {
        lenisRef.current.scrollTo(this as HTMLElement, {
          offset: -80,
          duration: 1.2,
        });
      } else {
        originalScrollIntoView.call(this, options);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Listen for reduced motion changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenisRef.current?.destroy();
        lenisRef.current = null;
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      lenisRef.current?.destroy();
      document.removeEventListener('click', handleAnchorClick);
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.scrollTo = originalScrollTo;
      Element.prototype.scrollIntoView = originalScrollIntoView;
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
