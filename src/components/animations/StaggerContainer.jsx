import { m as motion } from 'motion/react';
import { staggerVariants } from '../../animations/variants.js';
import { viewportOnce } from '../../animations/motionConfig.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

export default function StaggerContainer({ children, className = '', as = 'div' }) {
  const reducedMotion = useReducedMotion();
  const MotionElement = motion[as] ?? motion.div;

  return (
    <MotionElement
      className={className}
      variants={staggerVariants}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </MotionElement>
  );
}
