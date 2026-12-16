import { ReactNode, forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  stagger?: boolean;
}

// Academic, calm easing - cubic-bezier(0.22, 1, 0.36, 1)
const CALM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DURATION = 0.5; // 350-650ms range
const TRANSFORM_DISTANCE = 16; // ≤ 20px

const AnimatedSection = forwardRef<HTMLDivElement, AnimatedSectionProps>(
  ({ children, className = '', delay = 0, direction = 'up', stagger = false }, ref) => {
    const prefersReducedMotion = useReducedMotion();

    const getInitialPosition = () => {
      if (prefersReducedMotion) return { opacity: 1 };
      
      switch (direction) {
        case 'up':
          return { opacity: 0, y: TRANSFORM_DISTANCE };
        case 'down':
          return { opacity: 0, y: -TRANSFORM_DISTANCE };
        case 'left':
          return { opacity: 0, x: -TRANSFORM_DISTANCE };
        case 'right':
          return { opacity: 0, x: TRANSFORM_DISTANCE };
        case 'fade':
          return { opacity: 0 };
        default:
          return { opacity: 0, y: TRANSFORM_DISTANCE };
      }
    };

    const getAnimatePosition = () => {
      switch (direction) {
        case 'up':
        case 'down':
          return { opacity: 1, y: 0 };
        case 'left':
        case 'right':
          return { opacity: 1, x: 0 };
        case 'fade':
          return { opacity: 1 };
        default:
          return { opacity: 1, y: 0 };
      }
    };

    return (
      <motion.div
        ref={ref}
        className={className}
        initial={getInitialPosition()}
        whileInView={getAnimatePosition()}
        viewport={{ once: true, margin: '-80px' }}
        transition={{
          duration: prefersReducedMotion ? 0 : DURATION,
          delay: prefersReducedMotion ? 0 : delay,
          ease: CALM_EASE
        }}
      >
        {children}
      </motion.div>
    );
  }
);

AnimatedSection.displayName = 'AnimatedSection';

export default AnimatedSection;
