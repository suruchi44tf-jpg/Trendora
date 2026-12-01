import { useState } from 'react';
import { m as motion } from 'motion/react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/catalog.js';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { springInteraction } from '../../animations/transitions.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

const FALLBACK_IMAGE = '/images/product-fallback.svg';
const swatches = { black:'#191919', white:'#f7f5ef', ivory:'#e9e2d4', cream:'#eee6d6', stone:'#aaa49a', grey:'#888888', charcoal:'#414044', navy:'#273449', blue:'#5e83aa', 'sky blue':'#a9c8df', indigo:'#34475f', 'mid blue':'#6283a1', 'light blue':'#a9c5db', 'washed blue':'#8aa3b4', 'washed black':'#454343', red:'#9c302b', burgundy:'#642d3d', pink:'#d7a5b2', rose:'#d49ca5', green:'#4d7455', olive:'#63694d', sage:'#8b9b83', teal:'#39797b', rust:'#a35b43', mustard:'#c69a43', camel:'#aa8b65', tan:'#ae805a', brown:'#76543e', gold:'#c4a24f', silver:'#bfc2c3', beige:'#c4b8a3', nude:'#d6b4a0', parchment:'#e7ddc8', chalk:'#eee9df', volt:'#c7dd32', floral:'#bd7e8d', stripe:'#8da4ba', multicolor:'#b28389' };

export default function ProductCard({product}) {
  const [imageFailed,setImageFailed]=useState(false);
  const {isWishlisted,toggleWishlist}=useWishlist();
  const reducedMotion=useReducedMotion();
  const saved=isWishlisted(product.id);
  const image=imageFailed?FALLBACK_IMAGE:product.images?.[0]||FALLBACK_IMAGE;
  const tiltCard=(event)=>{
    if(event.pointerType!=='mouse'||!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
    const bounds=event.currentTarget.getBoundingClientRect();
    const x=(event.clientX-bounds.left)/bounds.width-.5;
    const y=(event.clientY-bounds.top)/bounds.height-.5;
    event.currentTarget.style.setProperty('--card-tilt-x',`${(-y*5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--card-tilt-y',`${(x*5).toFixed(2)}deg`);
  };
  const resetCardTilt=(event)=>{
    event.currentTarget.style.removeProperty('--card-tilt-x');
    event.currentTarget.style.removeProperty('--card-tilt-y');
  };
  return <article onPointerMove={tiltCard} onPointerLeave={resetCardTilt} className="catalog-product-card">
    <Link to={`/product/${product.id}`} aria-label={`View ${product.brand} ${product.name}`} className="catalog-product-image-link">
      <div className="catalog-product-image"><img src={image} alt={product.name} loading="lazy" onError={()=>setImageFailed(true)}/>{product.isSale&&<span className="catalog-discount">-{product.discountPercentage}%</span>}<span className="quick-view-link">QUICK VIEW <ArrowUpRight size={13}/></span></div>
    </Link>
    <motion.button type="button" whileTap={reducedMotion?undefined:{scale:.86}} transition={springInteraction} aria-label={saved?`Remove ${product.name} from wishlist`:`Add ${product.name} to wishlist`} aria-pressed={saved} onClick={()=>toggleWishlist(product.id)} className={`catalog-wishlist ${saved?'is-saved':''}`}><Heart size={16} fill={saved?'currentColor':'none'}/></motion.button>
    <div className="catalog-product-copy"><p className="catalog-product-brand">{product.brand}</p><Link to={`/product/${product.id}`} className="catalog-product-name">{product.name}</Link>
      <div className="catalog-product-prices"><span>{formatPrice(product.price)}</span>{product.originalPrice>product.price&&<del>{formatPrice(product.originalPrice)}</del>}{product.discountPercentage>0&&<span className="catalog-discount-text">{product.discountPercentage}% off</span>}</div>
      {!!product.availableColors.length&&<div className="product-color-swatches" aria-label={`Available colours: ${product.availableColors.join(', ')}`}>{product.availableColors.slice(0,5).map((color)=><span key={color} title={color} style={{'--swatch-color':swatches[color.toLowerCase()]??'#9a70c7'}}/>)}</div>}
    </div>
  </article>;
}
