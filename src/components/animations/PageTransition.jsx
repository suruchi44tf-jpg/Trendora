import { m as motion } from 'motion/react';
import { routeTransition } from '../../animations/transitions.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

export default function PageTransition({ children, pageKey }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      key={pageKey}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
      transition={routeTransition}
      className="page-transition"
    >
      {children}
    </motion.div>
  );
}
