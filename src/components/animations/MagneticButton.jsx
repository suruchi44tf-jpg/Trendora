import { m as motion, useMotionValue, useSpring } from 'motion/react';
import { springInteraction } from '../../animations/transitions.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

export default function MagneticButton({ children, className = '' }) {
  const reducedMotion = useReducedMotion();
  const x = useSpring(useMotionValue(0), springInteraction);
  const y = useSpring(useMotionValue(0), springInteraction);

  const move = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className={`magnetic-button ${className}`.trim()}
      style={reducedMotion ? undefined : { x, y }}
      onPointerMove={move}
      onPointerLeave={reset}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      transition={springInteraction}
    >
      {children}
    </motion.span>
  );
}
