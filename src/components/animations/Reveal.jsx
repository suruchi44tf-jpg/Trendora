import { m as motion } from 'motion/react';
import { fadeUpVariants } from '../../animations/variants.js';
import { revealTransition } from '../../animations/transitions.js';
import useScrollReveal from '../../animations/hooks/useScrollReveal.js';

export default function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const { ref, isInView, reducedMotion } = useScrollReveal();
  const MotionElement = motion[as] ?? motion.div;

  return (
    <MotionElement
      ref={ref}
      className={className}
      variants={fadeUpVariants}
      initial={reducedMotion ? false : 'hidden'}
      animate={reducedMotion || isInView ? 'visible' : 'hidden'}
      transition={{ ...revealTransition, delay: delay / 1000 }}
    >
      {children}
    </MotionElement>
  );
}
