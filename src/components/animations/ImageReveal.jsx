import { m as motion, useScroll, useTransform } from 'motion/react';
import useScrollReveal from '../../animations/hooks/useScrollReveal.js';
import { heroImageTransition, revealTransition } from '../../animations/transitions.js';

export default function ImageReveal({ children, className = '', parallax = false, imageScale = 1.06 }) {
  const { ref, isInView, reducedMotion } = useScrollReveal({ amount: 0.1 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <motion.div
      ref={ref}
      className={`image-reveal ${className}`.trim()}
      initial={reducedMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
      animate={isInView ? { clipPath: 'inset(0 0 0% 0)' } : undefined}
      transition={revealTransition}
    >
      <motion.div
        className="image-reveal-inner"
        initial={reducedMotion ? false : { scale: imageScale }}
        animate={isInView ? { scale: 1 } : undefined}
        transition={heroImageTransition}
        style={parallax && !reducedMotion ? { y } : undefined}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
