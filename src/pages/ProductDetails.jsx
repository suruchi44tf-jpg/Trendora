import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, m as motion } from 'motion/react';
import { ArrowLeft, Heart, Minus, Plus, Star, X, ZoomIn } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { formatPrice, getProductById } from '../utils/catalog.js';
import { products } from '../data/products.js';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useRecentlyViewed } from '../context/RecentlyViewedContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import ImageReveal from '../components/animations/ImageReveal.jsx';
import Reveal from '../components/animations/Reveal.jsx';
import ProductGrid from '../components/products/ProductGrid.jsx';

const colorValues = { black: '#191919', white: '#f7f5ef', ivory: '#e9e2d4', cream: '#eee6d6', stone: '#aaa49a', grey: '#888', charcoal: '#414044', navy: '#273449', blue: '#5e83aa', indigo: '#34475f', red: '#9c302b', burgundy: '#642d3d', pink: '#d7a5b2', rose: '#d49ca5', green: '#4d7455', olive: '#63694d', rust: '#a35b43', camel: '#aa8b65', tan: '#ae805a', brown: '#76543e', gold: '#c4a24f', silver: '#bfc2c3', beige: '#c4b8a3', nude: '#d6b4a0' };

export default function ProductDetails() {
  const params = useParams();
  const product = getProductById(params.productId ?? params.id, products);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { recordViewed, viewedProducts } = useRecentlyViewed();
  const { showToast } = useToast();
  const gallery = product?.images?.length ? product.images : ['/images/product-fallback.svg'];

  useEffect(() => {
    if (product) recordViewed(product.id);
  }, [product, recordViewed]);

  useEffect(() => {
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
    setActiveImage(0);
    setImageFailed(false);
    setZoomOpen(false);
  }, [params.productId, params.id]);

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setZoomOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [zoomOpen]);

  const relatedProducts = useMemo(() => product ? products.filter((item) => item.id !== product.id && (item.category === product.category || item.brand === product.brand)).slice(0, 4) : [], [product]);
  const recentlyViewed = viewedProducts.filter((item) => item.id !== product?.id).slice(0, 4);

  if (!product) return <div className="page-content product-not-found"><p className="eyebrow-muted">THIS PIECE HAS MOVED ON</p><h1 className="editorial-section-title">Product <em>not found.</em></h1><Link to="/collections" className="text-link">BACK TO THE EDIT ↗</Link></div>;

  const image = imageFailed ? '/images/product-fallback.svg' : gallery[Math.min(activeImage, gallery.length - 1)];
  const saved = isWishlisted(product.id);
  const add = () => {
    if (product.availableSizes.length && !selectedSize) { showToast('Select a size before adding this piece to your bag.', 'info'); return; }
    if (product.availableColors.length && !selectedColor) { showToast('Select a colour before adding this piece to your bag.', 'info'); return; }
    const result = addToCart(product.id, { size: selectedSize, color: selectedColor }, quantity);
    showToast(result.message, result.ok ? 'success' : 'info');
  };
  const wishlist = () => {
    const nowSaved = toggleWishlist(product.id);
    showToast(nowSaved ? 'Saved to your wishlist.' : 'Removed from your wishlist.', 'success');
  };

  return <div className="page-content product-detail-page">
    <Link to="/collections" className="text-link product-back-link"><ArrowLeft size={14} /> BACK TO THE EDIT</Link>
    <article className="product-detail">
      <div className="product-detail-gallery">
        <ImageReveal className="product-detail-image-reveal"><img src={image} alt={`${product.name} by ${product.brand}`} onError={() => setImageFailed(true)} loading="eager" /></ImageReveal>
        <button type="button" className="product-image-zoom" onClick={() => setZoomOpen(true)} aria-label="Open product image"><ZoomIn size={17} /></button>
        {gallery.length > 1 && <div className="product-gallery-thumbnails" aria-label="Product images">{gallery.map((source, index) => <button key={source} type="button" aria-label={`Show product image ${index + 1}`} aria-pressed={activeImage === index} onClick={() => { setActiveImage(index); setImageFailed(false); }}><img src={source} alt="" loading="lazy" /></button>)}</div>}
      </div>
      <Reveal className="product-detail-copy">
        <p className="eyebrow-muted">{product.brand} · {product.category}</p>
        <h1>{product.name}</h1>
        <div className="product-detail-rating"><Star size={15} fill="currentColor" /><strong>{product.rating.toFixed(1)}</strong><span>({product.reviewCount} demo reviews)</span></div>
        <div className="product-detail-price"><strong>{formatPrice(product.price)}</strong>{product.originalPrice > product.price && <><del>{formatPrice(product.originalPrice)}</del><span>-{product.discountPercentage}%</span></>}</div>
        <p className="product-detail-description">{product.description}</p>
        <div className="product-detail-meta"><span>Availability</span><strong>{product.stock > 0 ? `${product.stock} in demo stock` : 'Currently unavailable'}</strong></div>
        <div className="product-detail-meta"><span>Category</span><strong>{product.category} / {product.subcategory}</strong></div>
        {product.availableColors.length > 0 && <fieldset className="product-option-picker"><legend>Colour{selectedColor ? ` · ${selectedColor}` : ' · Select one'}</legend><div className="product-color-options">{product.availableColors.map((color) => <button type="button" key={color} title={color} aria-label={`Choose ${color}`} aria-pressed={selectedColor === color} onClick={() => setSelectedColor(color)} style={{ '--option-color': colorValues[color.toLowerCase()] ?? '#9a70c7' }} className={selectedColor === color ? 'selected' : ''}><span /></button>)}</div></fieldset>}
        {product.availableSizes.length > 0 && <fieldset className="product-size-picker"><legend>Choose a size{selectedSize ? ` · ${selectedSize}` : ''}</legend><div>{product.availableSizes.map((size) => <button type="button" key={size} aria-pressed={selectedSize === size} onClick={() => setSelectedSize(size)} className={selectedSize === size ? 'selected' : ''}>{size}</button>)}</div></fieldset>}
        <div className="product-detail-quantity"><span>Quantity</span><div className="cart-quantity"><button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))}><Minus size={13} /></button><span aria-live="polite">{quantity}</span><button type="button" aria-label="Increase quantity" disabled={quantity >= product.stock} onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}><Plus size={13} /></button></div><span className="product-stock-note">{product.stock > 0 ? `${product.stock} available in demo stock` : 'Out of stock'}</span></div>
        <button type="button" disabled={product.stock < 1} onClick={add} className="product-detail-add">{product.stock < 1 ? 'CURRENTLY UNAVAILABLE' : 'ADD TO BAG'}</button>
        <button type="button" aria-pressed={saved} onClick={wishlist} className="product-detail-save"><Heart size={16} fill={saved ? 'currentColor' : 'none'} />{saved ? 'SAVED TO WISHLIST' : 'SAVE TO WISHLIST'}</button>
        <p className="demo-data-note">Demo catalogue: prices, ratings, reviews and stock are illustrative, not verified real-world information.</p>
      </Reveal>
    </article>

    {relatedProducts.length > 0 && <section className="shop-page-section"><div className="section-heading-row"><div><p className="eyebrow-muted">KEEP EXPLORING</p><h2 className="editorial-section-title">You may also <em>like.</em></h2></div></div><ProductGrid products={relatedProducts} /></section>}
    {recentlyViewed.length > 0 && <section className="shop-page-section"><div className="section-heading-row"><div><p className="eyebrow-muted">YOUR LAST LOOKS</p><h2 className="editorial-section-title">Recently <em>viewed.</em></h2></div></div><ProductGrid products={recentlyViewed} /></section>}

    <AnimatePresence>{zoomOpen && <motion.div className="product-image-modal" role="dialog" aria-modal="true" aria-label={`${product.name} image`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoomOpen(false)}><button type="button" aria-label="Close image" onClick={() => setZoomOpen(false)}><X size={22} /></button><img src={image} alt={`${product.name} by ${product.brand}`} onClick={(event) => event.stopPropagation()} /></motion.div>}</AnimatePresence>
  </div>;
}
