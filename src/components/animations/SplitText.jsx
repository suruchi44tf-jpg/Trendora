import { m as motion } from 'motion/react';
import { motionEase } from '../../animations/motionConfig.js';
import { splitLineVariants } from '../../animations/variants.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

export default function SplitText({ lines = [], className = '', delay = 0 }) {
  const reducedMotion = useReducedMotion();

  return (
    <span className={className} aria-hidden="true">
      {lines.map((line, index) => (
        <span className="split-line-clip" key={`${line}-${index}`}>
          <motion.span
            className="split-line"
            variants={splitLineVariants}
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            transition={{ duration: 0.9, ease: motionEase.cinematic, delay: reducedMotion ? 0 : delay + index * 0.15 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
