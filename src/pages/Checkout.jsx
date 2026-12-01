import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, LockKeyhole } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { formatPrice } from '../utils/catalog.js';
import { createOrder } from '../utils/api.js';

const initialAddress = { name: '', email: '', phone: '', address: '', apartment: '', city: '', state: '', pincode: '' };

export default function Checkout() {
  const { lineItems, itemCount, subtotal, discountTotal, deliveryFee, total, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState(() => ({ ...initialAddress, name: user?.name ?? '', email: user?.email ?? '' }));
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderReference, setOrderReference] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    setAddress((current) => ({ ...current, ...(user.savedAddress ?? {}), name: user.name, email: user.email }));
  }, [user?.id]);

  const updateAddress = (event) => setAddress((current) => ({ ...current, [event.target.name]: event.target.value }));
  const continueStep = (event) => {
    event.preventDefault();
    setStep((current) => Math.min(3, current + 1));
  };
  const placeDemoOrder = async () => {
    if (!paymentMethod || isSubmitting) return;
    setIsSubmitting(true);
    try {
      const result = await createOrder({
        customer: address,
        paymentMethod,
        items: lineItems.map(({ productId, size, color, quantity }) => ({ productId, size, color, quantity })),
      });
      clearCart();
      setOrderReference(result.order.reference);
      showToast('Your demo order was saved. No payment was processed.', 'success');
    } catch (error) {
      showToast(error.message || 'Could not save your order. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderReference) return <div className="page-content checkout-page"><section className="checkout-success"><span><Check size={24} /></span><p className="eyebrow-muted">DEMO ORDER SAVED</p><h1 className="editorial-section-title">A good choice.<br/><em>Thank you.</em></h1><p>Your reference is <strong>{orderReference}</strong>.</p><p className="demo-data-note">This demo order was saved to the database. No real payment was taken.</p><Link to="/collections" className="editorial-cta editorial-cta-light">CONTINUE EXPLORING ↗</Link></section></div>;

  if (!lineItems.length) return <div className="page-content checkout-page"><section className="catalog-empty"><p>Your checkout is waiting for a bag.</p><span>Add a piece before continuing.</span><Link to="/collections" className="text-link">EXPLORE THE COLLECTIONS ↗</Link></section></div>;

  if (!user) return <div className="page-content checkout-page"><section className="catalog-empty"><p>Sign in to complete your order.</p><span>Your saved details and order history stay with your account.</span><div className="checkout-actions"><Link to="/login" className="product-detail-save">SIGN IN</Link><Link to="/signup" className="product-detail-add">CREATE ACCOUNT</Link></div></section></div>;

  return <div className="page-content checkout-page">
    <header className="checkout-heading"><p className="eyebrow-muted">A SIMPLE, SECURE DEMO CHECKOUT</p><h1 className="editorial-section-title">Complete your <em>order.</em></h1></header>
    <ol className="checkout-steps" aria-label="Checkout progress">{['Delivery', 'Payment', 'Review'].map((label, index) => <li key={label} className={step === index + 1 ? 'active' : step > index + 1 ? 'complete' : ''}><span>{step > index + 1 ? <Check size={13} /> : `0${index + 1}`}</span>{label}</li>)}</ol>
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={continueStep}>
        {step === 1 && <section className="checkout-step-panel"><p className="eyebrow-muted">STEP 01 / DELIVERY</p><h2>Where should we send it?</h2><div className="checkout-fields">
          <label>Full name<input name="name" autoComplete="name" required minLength="2" value={address.name} onChange={updateAddress} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required value={address.email} onChange={updateAddress} /></label>
          <label>Mobile number<input name="phone" type="tel" inputMode="numeric" autoComplete="tel" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" required value={address.phone} onChange={updateAddress} /></label>
          <label className="checkout-field-wide">Street address<input name="address" autoComplete="street-address" required value={address.address} onChange={updateAddress} /></label>
          <label className="checkout-field-wide">Apartment, suite, etc. <span>(optional)</span><input name="apartment" autoComplete="address-line2" value={address.apartment} onChange={updateAddress} /></label>
          <label>City<input name="city" autoComplete="address-level2" required value={address.city} onChange={updateAddress} /></label>
          <label>State<input name="state" autoComplete="address-level1" required value={address.state} onChange={updateAddress} /></label>
          <label>PIN code<input name="pincode" inputMode="numeric" autoComplete="postal-code" pattern="[1-9][0-9]{5}" title="Enter a 6-digit PIN code" required value={address.pincode} onChange={updateAddress} /></label>
        </div></section>}
        {step === 2 && <section className="checkout-step-panel"><p className="eyebrow-muted">STEP 02 / PAYMENT</p><h2>Choose a demo payment option.</h2><p className="checkout-disclaimer"><LockKeyhole size={15}/> This is a simulation. No card details are requested and no payment is processed.</p><div className="checkout-payment-options">
          <label><input type="radio" name="payment" value="cod" required checked={paymentMethod === 'cod'} onChange={(event) => setPaymentMethod(event.target.value)} /><span><strong>Cash on delivery</strong><small>Demo selection only</small></span></label>
          <label><input type="radio" name="payment" value="simulated" required checked={paymentMethod === 'simulated'} onChange={(event) => setPaymentMethod(event.target.value)} /><span><strong>Simulated online payment</strong><small>No card or banking information is collected</small></span></label>
        </div></section>}
        {step === 3 && <section className="checkout-step-panel"><p className="eyebrow-muted">STEP 03 / REVIEW</p><h2>Everything look right?</h2><div className="checkout-address-review"><strong>{address.name}</strong><span>{address.email} · {address.phone}</span><span>{address.address}{address.apartment ? `, ${address.apartment}` : ''}</span><span>{address.city}, {address.state} {address.pincode}</span><button type="button" className="text-link" onClick={() => setStep(1)}>EDIT DELIVERY DETAILS</button></div><p className="checkout-disclaimer"><LockKeyhole size={15}/> {paymentMethod === 'cod' ? 'Cash on delivery (demo)' : 'Simulated online payment'} — no actual payment will occur.</p><div className="checkout-review-lines">{lineItems.map(({ product, size, color, quantity }) => <div key={`${product.id}-${size}-${color}`}><span>{product.name} · {size} / {color} × {quantity}</span><strong>{formatPrice(product.price * quantity)}</strong></div>)}</div></section>}

        <div className="checkout-actions">{step > 1 && <button type="button" className="product-detail-save" onClick={() => setStep((current) => current - 1)}><ChevronLeft size={15} /> BACK</button>}{step < 3 ? <button type="submit" className="product-detail-add">CONTINUE <ChevronRight size={15} /></button> : <button type="button" disabled={isSubmitting} onClick={placeDemoOrder} className="product-detail-add">{isSubmitting ? 'CREATING DEMO ORDER…' : 'PLACE DEMO ORDER'}</button>}</div>
      </form>
      <aside className="cart-summary checkout-summary"><p className="eyebrow-muted">YOUR ORDER · {itemCount} {itemCount === 1 ? 'PIECE' : 'PIECES'}</p>{lineItems.map(({ product, size, color, quantity }) => <div className="checkout-summary-item" key={`${product.id}-${size}-${color}`}><img src={product.images[0]} alt="" loading="lazy"/><span>{product.brand}<small>{product.name} · {size} / {color} × {quantity}</small></span><strong>{formatPrice(product.price * quantity)}</strong></div>)}<div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>{discountTotal > 0 && <div><span>Discount savings</span><strong>−{formatPrice(discountTotal)}</strong></div>}<div><span>Delivery</span><strong>{deliveryFee ? formatPrice(deliveryFee) : 'Complimentary'}</strong></div><div className="cart-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><p className="demo-data-note">Illustrative demo prices. No real purchase is made.</p><Link to="/cart" className="text-link">EDIT BAG ↗</Link></aside>
    </div>
  </div>;
}
