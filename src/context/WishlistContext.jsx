import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { products } from '../data/products.js';
import { useAuth } from './AuthContext.jsx';
import { saveAccountState } from '../utils/api.js';

export const WishlistContext = createContext(null);
const STORAGE_KEY = 'trendora-wishlist';
const validIds = new Set(products.map((product) => product.id));
const sanitizeWishlist = (value) => Array.isArray(value) ? [...new Set(value.filter((id) => validIds.has(id)))] : [];

export function WishlistProvider({ children }) {
  const [productIds, setProductIds] = useLocalStorage(STORAGE_KEY, [], sanitizeWishlist);
  const { user, authReady } = useAuth();
  const ownerId = useRef(null);
  const skipSync = useRef(false);

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      ownerId.current = user.id;
      skipSync.current = true;
      setProductIds((current) => user.wishlist?.length ? user.wishlist : current);
    } else if (ownerId.current) {
      ownerId.current = null;
      setProductIds([]);
    }
  }, [authReady, user?.id, setProductIds]);

  useEffect(() => {
    if (!authReady || !user || ownerId.current !== user.id) return undefined;
    if (skipSync.current) { skipSync.current = false; return undefined; }
    const timer = window.setTimeout(() => {
      saveAccountState({ wishlist: productIds }).catch((error) => console.error('Could not sync the wishlist:', error.message));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [productIds, user?.id, authReady]);
  const addToWishlist = useCallback((id) => {
    if (!validIds.has(id)) return false;
    setProductIds((current) => current.includes(id) ? current : [...current, id]);
    return true;
  }, [setProductIds]);
  const removeFromWishlist = useCallback((id) => setProductIds((current) => current.filter((item) => item !== id)), [setProductIds]);
  const toggleWishlist = useCallback((id) => {
    if (!validIds.has(id)) return false;
    const saved = productIds.includes(id);
    setProductIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    return !saved;
  }, [productIds, setProductIds]);
  const clearWishlist = useCallback(() => setProductIds([]), [setProductIds]);
  const value = useMemo(() => ({
    productIds,
    count: productIds.length,
    isWishlisted: (id) => productIds.includes(id),
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
  }), [productIds, addToWishlist, removeFromWishlist, toggleWishlist, clearWishlist]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside WishlistProvider');
  return context;
}
