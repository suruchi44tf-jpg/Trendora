import { motionDuration, motionEase } from './motionConfig.js';

export const revealTransition = {
  duration: motionDuration.reveal,
  ease: motionEase.editorial,
};

export const heroImageTransition = {
  duration: motionDuration.image,
  ease: motionEase.cinematic,
};

export const routeTransition = {
  duration: motionDuration.page,
  ease: motionEase.editorial,
};

export const springInteraction = {
  type: 'spring',
  stiffness: 420,
  damping: 28,
  mass: 0.7,
};
