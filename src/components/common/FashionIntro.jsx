// Timing + skip control for the login / sign up intro (the sketch card draws,
// then glides left while the form card slides in from the right).
export const AUTH_INTRO_TIMING = {
  hold: 0.5,    // seconds to admire the finished sketch before the cards move
  move: 0.95,   // seconds for the sketch card to glide aside / the form to slide in
  scale: 1.18,  // how much larger the sketch card is while it is being drawn (1 = same size)
};

export function SkipIntroButton({ onSkip }) {
  return (
    <button type="button" className="fashion-intro-skip" onClick={onSkip}>
      SKIP INTRO <span aria-hidden="true">↗</span>
    </button>
  );
}
