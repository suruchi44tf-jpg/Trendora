import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/catalog.js';
import { useToast } from '../context/ToastContext.jsx';

export default function Cart() {
  const { lineItems, itemCount, subtotal, discountTotal, deliveryFee, total, freeShippingThreshold, freeShippingRemaining, setQuantity, removeFromCart } = useCart();
  const { showToast } = useToast();
  return (
    <div className="page-content cart-page">
      <header className="catalog-page-heading"><div><p className="eyebrow-muted">YOUR EDIT, READY WHEN YOU ARE</p><h1 className="editorial-section-title">Shopping <em>bag.</em></h1><p className="catalog-result-count">{itemCount} {itemCount === 1 ? 'piece' : 'pieces'}</p></div></header>
      {lineItems.length ? <div className="cart-layout">
        <div className="cart-items">
          {lineItems.map(({ product, size, color, quantity }) => (
            <article className="cart-item" key={`${product.id}-${size}-${color}`}>
              <Link to={`/product/${product.id}`} className="cart-item-image"><img src={product.images[0]} alt={product.name} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/images/product-fallback.svg'; }} /></Link>
              <div className="cart-item-info"><p className="catalog-product-brand">{product.brand}</p><Link to={`/product/${product.id}`} className="catalog-product-name">{product.name}</Link><p className="cart-item-size">Size: {size} <span>·</span> Colour: {color}</p><strong>{formatPrice(product.price)}</strong>
                <div className="cart-quantity"><button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => setQuantity(product.id, { size, color }, quantity - 1)}><Minus size={13} /></button><span aria-live="polite">{quantity}</span><button type="button" aria-label={`Increase quantity of ${product.name}`} disabled={quantity >= product.stock} onClick={() => { const result = setQuantity(product.id, { size, color }, quantity + 1); if (!result.ok) showToast(result.message, 'info'); }}><Plus size={13} /></button></div><p className="cart-stock-note">{product.stock - quantity > 0 ? `${product.stock - quantity} more available in this demo` : 'Demo stock limit reached'}</p>
              </div>
              <button type="button" aria-label={`Remove ${product.name} from bag`} className="cart-remove" onClick={() => { removeFromCart(product.id, { size, color }); showToast(`${product.name} removed from your bag.`, 'info'); }}><Trash2 size={15} /></button>
            </article>
          ))}
        </div>
        <aside className="cart-summary"><p className="eyebrow-muted">ORDER SUMMARY</p>
          <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          {discountTotal > 0 && <div><span>You save</span><strong className="cart-savings">−{formatPrice(discountTotal)}</strong></div>}
          <div><span>Delivery</span><strong>{deliveryFee ? formatPrice(deliveryFee) : 'Complimentary'}</strong></div>
          <div className="cart-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          {freeShippingRemaining > 0 ? <p className="shipping-progress-note">Add {formatPrice(freeShippingRemaining)} more for complimentary delivery.</p> : <p className="shipping-progress-note">Your order qualifies for complimentary delivery.</p>}
          <p className="demo-data-note">Demo pricing and stock are illustrative. Checkout uses a simulated flow; no payment will be taken.</p>
          <Link to="/checkout" className="product-detail-add cart-checkout-link">CONTINUE TO CHECKOUT ↗</Link>
          <Link to="/collections" className="text-link">CONTINUE SHOPPING ↗</Link>
        </aside>
      </div> : <div className="catalog-empty"><p>Your bag is taking a breather.</p><span>Add a piece you love and it will be waiting here.</span><Link to="/collections" className="text-link">EXPLORE THE COLLECTIONS ↗</Link></div>}
    </div>
  );
}
