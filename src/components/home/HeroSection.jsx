import { useState } from 'react';
import { Fragment } from 'react';
import { AnimatePresence, m as motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { heroImageTransition, springInteraction } from '../../animations/transitions.js';
import { fadeUpVariants } from '../../animations/variants.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';
import MagneticButton from '../animations/MagneticButton.jsx';
import SplitText from '../animations/SplitText.jsx';

const campaigns = [
  { image: 'photo-1529139574466-a303027c1d8b', position: 'center 39%', collection: 'THE FALL / WINTER 25 EDIT', number: '01' },
  { image: 'photo-1523398002811-999ca8dec234', position: 'center 38%', collection: 'MODERN UNIFORM — VOL. 02', number: '02' },
  { image: 'photo-1539109136881-3be0616acf4b', position: 'center 38%', collection: 'A STUDY IN SELF EXPRESSION', number: '03' },
];

const photoSpring = { stiffness: 65, damping: 22, mass: 0.8 };
const headlineLines = ['DEFINE', <Fragment key="style">YOUR STYLE<span className="hero-period">.</span></Fragment>];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const campaign = campaigns[active];
  const reducedMotion = useReducedMotion();
  const photoX = useSpring(useMotionValue(0), photoSpring);
  const photoY = useSpring(useMotionValue(0), photoSpring);
  const rotateX = useSpring(useMotionValue(0), photoSpring);
  const rotateY = useSpring(useMotionValue(0), photoSpring);
  const step = (direction) => setActive((current) => (current + direction + campaigns.length) % campaigns.length);

  const moveHeroImage = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    photoX.set(-x * 12);
    photoY.set(-y * 8);
    rotateX.set(y * 1.2);
    rotateY.set(-x * 1.2);
  };

  const resetHeroImage = () => {
    photoX.set(0);
    photoY.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section onPointerMove={moveHeroImage} onPointerLeave={resetHeroImage} aria-label="Trendora fashion campaign" className="editorial-hero">
      <AnimatePresence mode="sync">
        <motion.img
          key={campaign.image}
          src={`https://images.unsplash.com/${campaign.image}?auto=format&fit=crop&w=2000&q=88`}
          srcSet={[900, 1400, 2000].map((width) => `https://images.unsplash.com/${campaign.image}?auto=format&fit=crop&w=${width}&q=85 ${width}w`).join(', ')}
          sizes="100vw"
          alt="Fashion campaign featuring expressive contemporary streetwear"
          className="editorial-hero-image"
          style={{ objectPosition: campaign.position, x: photoX, y: photoY, rotateX, rotateY }}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)', scale: 1.08 }}
          animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, scale: 1.025 }}
          transition={heroImageTransition}
          fetchpriority="high"
        />
      </AnimatePresence>
      <div className="editorial-hero-shade" />

      <div className="editorial-hero-inner">
        <div className="hero-copy">
          <motion.p className="hero-kicker" variants={fadeUpVariants} initial={reducedMotion ? false : 'hidden'} animate="visible" transition={{ duration: 0.65, delay: reducedMotion ? 0 : 0.42 }}>
            <span /> THE TRENDORA POINT OF VIEW
          </motion.p>
          <h1 aria-label="DEFINE. YOUR STYLE." className="hero-headline">
            <SplitText lines={headlineLines} delay={reducedMotion ? 0 : 0.58} />
          </h1>
          <motion.p className="hero-description" variants={fadeUpVariants} initial={reducedMotion ? false : 'hidden'} animate="visible" transition={{ duration: 0.68, delay: reducedMotion ? 0 : 1.03 }}>
            Fashion has no boundaries.<br className="hidden sm:block" /> Discover your identity.
          </motion.p>
          <motion.div className="mt-8 flex flex-wrap gap-3" variants={fadeUpVariants} initial={reducedMotion ? false : 'hidden'} animate="visible" transition={{ duration: 0.62, delay: reducedMotion ? 0 : 1.2 }}>
            <MagneticButton><Link to="/men" className="editorial-cta editorial-cta-light">EXPLORE MEN <ArrowRight size={14} /></Link></MagneticButton>
            <MagneticButton><Link to="/women" className="editorial-cta editorial-cta-outline">EXPLORE WOMEN <ArrowRight size={14} /></Link></MagneticButton>
          </motion.div>
        </div>

        <motion.div className="hero-caption" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: reducedMotion ? 0 : 1.15, ease: [0.2, 0.7, 0.25, 1] }}>
          <div>
            <span className="eyebrow-muted">CURRENT CAMPAIGN</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={campaign.collection} className="mt-2 text-[10px] font-medium tracking-[.17em] text-[#f5f2ee]" initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -4 }} transition={{ duration: 0.32 }}>
                {campaign.collection}
              </motion.p>
            </AnimatePresence>
          </div>
          <a href="#the-edit" className="hidden items-center gap-2 text-[9px] tracking-[.18em] text-white/65 transition hover:text-white sm:inline-flex"><ArrowDown size={14} /> DISCOVER THE EDIT</a>
          <div className="hero-controls">
            <motion.span key={campaign.number} className="mr-1 font-mono text-[10px] text-white/70" initial={reducedMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
              {campaign.number} <span className="text-white/35">/ 03</span>
            </motion.span>
            <motion.button type="button" whileTap={reducedMotion ? undefined : { scale: 0.92 }} transition={springInteraction} onClick={() => step(-1)} aria-label="Previous campaign" className="hero-control"><ArrowLeft size={14} /></motion.button>
            <motion.button type="button" whileTap={reducedMotion ? undefined : { scale: 0.92 }} transition={springInteraction} onClick={() => step(1)} aria-label="Next campaign" className="hero-control"><ArrowRight size={14} /></motion.button>
            <span className="hero-slide-progress" aria-hidden="true"><motion.span key={campaign.number} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.42, ease: [0.2, 0.7, 0.25, 1] }} /></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
