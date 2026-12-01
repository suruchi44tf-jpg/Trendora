import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { products } from '../data/products.js';
import { useAuth } from './AuthContext.jsx';
import { saveAccountState } from '../utils/api.js';

export const CartContext = createContext(null);
export const FREE_SHIPPING_THRESHOLD = 999;
export const DEMO_DELIVERY_FEE = 99;
const STORAGE_KEY = 'trendora-cart';
const productById = new Map(products.map((product) => [product.id, product]));

function cartKey(item) {
  return `${item.productId}:${item.size ?? ''}:${item.color ?? ''}`;
}

function sanitizeCart(value) {
  if (!Array.isArray(value)) return [];
  const normalized = new Map();
  value.forEach((item) => {
    const product = productById.get(item?.productId);
    const quantity = Math.floor(Number(item?.quantity));
    if (!product || !Number.isFinite(quantity) || quantity < 1 || !item?.size) return;
    if (!product.availableSizes.includes(item.size)) return;
    const color = product.availableColors.includes(item.color) ? item.color : product.availableColors[0];
    const key = cartKey({ productId: product.id, size: item.size, color });
    const existing = normalized.get(key);
    normalized.set(key, {
      productId: product.id,
      size: item.size,
      color,
      quantity: Math.min(product.stock, (existing?.quantity ?? 0) + quantity),
    });
  });
  return [...normalized.values()];
}

function toVariant(options = {}) {
  return typeof options === 'string' ? { size: options } : (options ?? {});
}

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEY, [], sanitizeCart);
  const { user, authReady } = useAuth();
  const ownerId = useRef(null);
  const skipSync = useRef(false);

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      ownerId.current = user.id;
      skipSync.current = true;
      setItems((current) => user.cart?.length ? user.cart : current);
    } else if (ownerId.current) {
      ownerId.current = null;
      setItems([]);
    }
  }, [authReady, user?.id, setItems]);

  useEffect(() => {
    if (!authReady || !user || ownerId.current !== user.id) return undefined;
    if (skipSync.current) { skipSync.current = false; return undefined; }
    const timer = window.setTimeout(() => {
      saveAccountState({ cart: items }).catch((error) => console.error('Could not sync the saved bag:', error.message));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [items, user?.id, authReady]);

  const addToCart = useCallback((productId, options, amount = 1) => {
    const product = productById.get(productId);
    const variant = toVariant(options);
    const size = variant.size ?? product?.availableSizes[0];
    const color = variant.color ?? product?.availableColors[0];
    const quantity = Math.floor(Number(amount));
    if (!product) return { ok: false, message: 'This product is no longer available.' };
    if (!size || !product.availableSizes.includes(size)) return { ok: false, message: 'Choose an available size first.' };
    if (!color || !product.availableColors.includes(color)) return { ok: false, message: 'Choose an available colour first.' };
    if (!Number.isFinite(quantity) || quantity < 1) return { ok: false, message: 'Choose a valid quantity.' };

    const key = cartKey({ productId, size, color });
    const current = items.find((item) => cartKey(item) === key);
    const nextQuantity = (current?.quantity ?? 0) + quantity;
    if (nextQuantity > product.stock) return { ok: false, message: `Only ${product.stock} available in this variant.` };

    setItems((currentItems) => {
      const existing = currentItems.find((item) => cartKey(item) === key);
      return existing
        ? currentItems.map((item) => cartKey(item) === key ? { ...item, quantity: item.quantity + quantity } : item)
        : [...currentItems, { productId, size, color, quantity }];
    });
    return { ok: true, message: `${product.name} added to your bag.` };
  }, [items, setItems]);

  const setQuantity = useCallback((productId, options, nextQuantity) => {
    const variant = toVariant(options);
    const size = variant.size ?? productById.get(productId)?.availableSizes[0];
    const color = variant.color ?? productById.get(productId)?.availableColors[0];
    const quantity = Math.floor(Number(nextQuantity));
    const product = productById.get(productId);
    if (!product || !size || !color || !Number.isFinite(quantity)) return { ok: false, message: 'Invalid cart item.' };
    if (quantity > product.stock) return { ok: false, message: `Only ${product.stock} available in this variant.` };
    const key = cartKey({ productId, size, color });
    setItems((current) => quantity < 1
      ? current.filter((item) => cartKey(item) !== key)
      : current.map((item) => cartKey(item) === key ? { ...item, quantity } : item));
    return { ok: true };
  }, [setItems]);

  const removeFromCart = useCallback((productId, options = {}) => {
    const variant = toVariant(options);
    const size = variant.size ?? productById.get(productId)?.availableSizes[0];
    const color = variant.color ?? productById.get(productId)?.availableColors[0];
    const key = cartKey({ productId, size, color });
    setItems((current) => current.filter((item) => cartKey(item) !== key));
  }, [setItems]);

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const lineItems = useMemo(() => items.map((item) => ({
    ...item,
    product: productById.get(item.productId),
  })).filter((item) => item.product), [items]);
  const subtotal = useMemo(() => lineItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [lineItems]);
  const discountTotal = useMemo(() => lineItems.reduce((sum, item) => sum + Math.max(0, item.product.originalPrice - item.product.price) * item.quantity, 0), [lineItems]);
  const deliveryFee = subtotal === 0 || subtotal > FREE_SHIPPING_THRESHOLD ? 0 : DEMO_DELIVERY_FEE;

  const value = useMemo(() => ({
    items,
    lineItems,
    itemCount: items.reduce((count, item) => count + item.quantity, 0),
    subtotal,
    discountTotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    freeShippingRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD + 1 - subtotal),
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart,
  }), [items, lineItems, subtotal, discountTotal, deliveryFee, addToCart, setQuantity, removeFromCart, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
