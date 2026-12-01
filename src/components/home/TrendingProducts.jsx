import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../products/ProductCard.jsx';
import { products as catalogue } from '../../data/products.js';
import { sortProducts } from '../../utils/catalog.js';
import { m as motion } from 'motion/react';
import StaggerContainer from '../animations/StaggerContainer.jsx';
import { fadeUpVariants, productEntranceVariants } from '../../animations/variants.js';
import { revealTransition } from '../../animations/transitions.js';

export default function TrendingProducts({title='Trending now',eyebrow='THE PIECES EVERYONE IS TALKING ABOUT',items}) {
  const visibleItems=sortProducts(items??catalogue.filter((product)=>product.collectionTags.includes('Trending Now')),'recommended');
  return <section className="home-section"><StaggerContainer className="section-heading-row"><div><motion.p className="eyebrow-muted" variants={fadeUpVariants} transition={{...revealTransition,delay:.04}}>{eyebrow}</motion.p><motion.h2 className="editorial-section-title" variants={fadeUpVariants} transition={{...revealTransition,delay:.11}}>{title}<span className="serif-dot">.</span></motion.h2></div><Link to="/collections" className="text-link hidden sm:inline-flex">VIEW ALL <ArrowRight size={13}/></Link></StaggerContainer><StaggerContainer className="editorial-products">{visibleItems.slice(0,5).map((product)=><motion.div key={product.id} variants={productEntranceVariants} transition={revealTransition}><ProductCard product={product}/></motion.div>)}</StaggerContainer><Link to="/collections" className="text-link mt-6 inline-flex sm:hidden">VIEW ALL <ArrowRight size={13}/></Link></section>;
}
