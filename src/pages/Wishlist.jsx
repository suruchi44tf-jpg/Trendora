import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { products } from '../data/products.js';

export default function Wishlist() {
  const { productIds, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [variants, setVariants] = useState({});
  const saved = useMemo(() => products.filter((product) => productIds.includes(product.id)), [productIds]);

  const moveToBag = (product) => {
    const variant = variants[product.id] ?? {};
    if (!variant.size || !variant.color) {
      showToast('Choose a size and colour before moving this piece to your bag.', 'info');
      return;
    }
    const result = addToCart(product.id, variant);
    showToast(result.message, result.ok ? 'success' : 'info');
    if (result.ok) removeFromWishlist(product.id);
  };

  return <div className="page-content wishlist-page">
    <header className="catalog-page-heading"><div><p className="eyebrow-muted">SAVED FOR LATER</p><h1 className="editorial-section-title">Your <em>wishlist.</em></h1><p className="catalog-result-count">{saved.length} saved pieces</p></div></header>
    {saved.length ? <div className="wishlist-item-grid">{saved.map((product) => (
      <div className="wishlist-saved-item" key={product.id}>
        <ProductCard product={product} />
        <div className="wishlist-variant-fields">
          <label>Size<select aria-label={`Choose size for ${product.name}`} value={variants[product.id]?.size ?? ''} onChange={(event) => setVariants((current) => ({ ...current, [product.id]: { ...current[product.id], size: event.target.value } }))}><option value="">Select size</option>{product.availableSizes.map((size) => <option value={size} key={size}>{size}</option>)}</select></label>
          <label>Colour<select aria-label={`Choose colour for ${product.name}`} value={variants[product.id]?.color ?? ''} onChange={(event) => setVariants((current) => ({ ...current, [product.id]: { ...current[product.id], color: event.target.value } }))}><option value="">Select colour</option>{product.availableColors.map((color) => <option value={color} key={color}>{color}</option>)}</select></label>
        </div>
        <button type="button" className="wishlist-move-button" onClick={() => moveToBag(product)}>MOVE TO BAG</button>
      </div>
    ))}</div> : <div className="catalog-empty"><p>Your wishlist is waiting.</p><span>Save pieces as you browse to keep them here.</span><Link to="/collections" className="text-link">EXPLORE THE COLLECTIONS ↗</Link></div>}
  </div>;
}
