import { m as motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories.js';
import StaggerContainer from '../animations/StaggerContainer.jsx';
import ImageReveal from '../animations/ImageReveal.jsx';
import { fadeUpVariants } from '../../animations/variants.js';
import { revealTransition } from '../../animations/transitions.js';

export default function CategorySection() {
  return (
    <section id="the-edit" className="home-section editorial-section">
      <StaggerContainer className="section-heading-row">
        <div>
          <motion.p className="eyebrow-muted" variants={fadeUpVariants} transition={{ ...revealTransition, delay: 0.04 }}>AN EDIT FOR EVERY POINT OF VIEW</motion.p>
          <motion.h2 className="editorial-section-title" variants={fadeUpVariants} transition={{ ...revealTransition, delay: 0.12 }}>Find your <em>form.</em></motion.h2>
        </div>
        <motion.p className="section-note" variants={fadeUpVariants} transition={{ ...revealTransition, delay: 0.2 }}>
          Explore the pieces and perspectives shaping<br className="hidden md:block" /> the way we get dressed now.
        </motion.p>
      </StaggerContainer>
      <div className="category-editorial-grid">
        {categories.map((item) => (
          <Link key={item.title} to={item.to} className="category-editorial">
            <ImageReveal className="category-editorial-media" parallax>
              <img src={item.image} alt={item.title} loading="lazy" style={{ objectPosition: item.position }} />
            </ImageReveal>
            <span className="category-wash" />
            <span className="category-index">{item.index} / THE EDIT</span>
            <span className="category-copy">
              <span className="category-subtitle">{item.subtitle}</span>
              <span className="category-title">{item.title}</span>
              <span className="category-shop">SHOP THE EDIT <ArrowUpRight size={14} /></span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
