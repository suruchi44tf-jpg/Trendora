import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { products } from '../data/products.js';
import { useAuth } from './AuthContext.jsx';
import { saveAccountState } from '../utils/api.js';

const RecentlyViewedContext = createContext(null);
const STORAGE_KEY = 'trendora-recently-viewed';
const validIds = new Set(products.map((product) => product.id));
const sanitizeIds = (value) => Array.isArray(value) ? [...new Set(value.filter((id) => validIds.has(id)))].slice(0, 8) : [];

export function RecentlyViewedProvider({ children }) {
  const [productIds, setProductIds] = useLocalStorage(STORAGE_KEY, [], sanitizeIds);
  const { user, authReady } = useAuth();
  const ownerId = useRef(null);
  const skipSync = useRef(false);

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      ownerId.current = user.id;
      skipSync.current = true;
      setProductIds((current) => user.recentlyViewed?.length ? user.recentlyViewed : current);
    } else if (ownerId.current) {
      ownerId.current = null;
      setProductIds([]);
    }
  }, [authReady, user?.id, setProductIds]);

  useEffect(() => {
    if (!authReady || !user || ownerId.current !== user.id) return undefined;
    if (skipSync.current) { skipSync.current = false; return undefined; }
    const timer = window.setTimeout(() => {
      saveAccountState({ recentlyViewed: productIds }).catch((error) => console.error('Could not sync recently viewed products:', error.message));
    }, 300);
    return () => window.clearTimeout(timer);
  }, [productIds, user?.id, authReady]);
  const recordViewed = useCallback((id) => {
    if (!validIds.has(id)) return;
    setProductIds((current) => [id, ...current.filter((item) => item !== id)].slice(0, 8));
  }, [setProductIds]);
  const viewedProducts = useMemo(() => productIds.map((id) => products.find((product) => product.id === id)).filter(Boolean), [productIds]);
  const value = useMemo(() => ({ productIds, viewedProducts, recordViewed }), [productIds, viewedProducts, recordViewed]);
  return <RecentlyViewedContext.Provider value={value}>{children}</RecentlyViewedContext.Provider>;
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);
  if (!context) throw new Error('useRecentlyViewed must be used inside RecentlyViewedProvider');
  return context;
}
