import { useInView } from 'motion/react';
import { useRef } from 'react';
import { viewportOnce } from '../motionConfig.js';
import useReducedMotion from './useReducedMotion.js';

export default function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(ref, { ...viewportOnce, ...options });

  return { ref, isInView: reducedMotion || isInView, reducedMotion };
}
