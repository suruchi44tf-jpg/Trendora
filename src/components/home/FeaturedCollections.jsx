import { m as motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StaggerContainer from '../animations/StaggerContainer.jsx';
import ImageReveal from '../animations/ImageReveal.jsx';
import { fadeUpVariants } from '../../animations/variants.js';
import { revealTransition } from '../../animations/transitions.js';

const collections = [
  { no: '01', name: 'New Perspective', season: 'SPRING / SUMMER', image: 'photo-1483985988355-763728e1935b' },
  { no: '02', name: 'The Essentialist', season: 'A STUDY IN FORM', image: 'photo-1485230895905-ec40ba36b9bc' },
  { no: '03', name: 'Off The Record', season: 'AFTER HOURS', image: 'photo-1529139574466-a303027c1d8b' },
];

export default function FeaturedCollections() {
  return (
    <section className="home-section">
      <StaggerContainer className="section-heading-row">
        <div>
          <motion.p className="eyebrow-muted" variants={fadeUpVariants} transition={{ ...revealTransition, delay: 0.04 }}>SELECTED BY THE EDITORS</motion.p>
          <motion.h2 className="editorial-section-title" variants={fadeUpVariants} transition={{ ...revealTransition, delay: 0.12 }}>Featured <em>collections.</em></motion.h2>
        </div>
        <motion.div variants={fadeUpVariants} transition={{ ...revealTransition, delay: 0.2 }}>
          <Link to="/collections" className="text-link hidden sm:inline-flex">ALL COLLECTIONS <ArrowUpRight size={13} /></Link>
        </motion.div>
      </StaggerContainer>
      <div className="collection-story-grid">
        {collections.map((collection) => (
          <Link key={collection.no} to="/collections" className="collection-story">
            <div className="collection-story-image">
              <ImageReveal className="collection-story-media" parallax>
                <img src={`https://images.unsplash.com/${collection.image}?auto=format&fit=crop&w=1000&q=88`} alt={`${collection.name} fashion collection`} loading="lazy" />
              </ImageReveal>
              <span className="collection-story-index">{collection.no}</span>
            </div>
            <div className="collection-story-meta">
              <div><p className="eyebrow-muted">{collection.season}</p><h3>{collection.name}</h3></div>
              <ArrowUpRight size={17} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
