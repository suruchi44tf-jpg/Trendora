import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Clock3, Search, X } from 'lucide-react';
import { products } from '../../data/products.js';
import { brands } from '../../data/brands.js';
import { readStorage, writeStorage } from '../../utils/storage.js';

const RECENT_SEARCH_KEY = 'trendora-recent-searches';
const normalize = (value) => String(value ?? '').trim().toLowerCase();

export default function SearchBar({ className = '', autoFocus = false, onNavigate, ...props }) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState(() => {
    const stored = readStorage(RECENT_SEARCH_KEY, []);
    return Array.isArray(stored) ? stored.filter((item) => typeof item === 'string').slice(0, 5) : [];
  });
  const navigate = useNavigate();
  const normalizedQuery = normalize(debouncedQuery);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 180);
    return () => window.clearTimeout(timer);
  }, [query]);

  const suggestions = useMemo(() => {
    if (normalizedQuery.length < 2) return { products: [], brands: [] };
    const matchesProduct = (product) => [product.name, product.brand, product.category, product.subcategory, product.description]
      .some((field) => normalize(field).includes(normalizedQuery));
    return {
      products: products.filter(matchesProduct).slice(0, 5),
      brands: brands.filter((brand) => normalize(brand.name).includes(normalizedQuery)).slice(0, 4),
    };
  }, [normalizedQuery]);
  const hasSuggestions = suggestions.products.length > 0 || suggestions.brands.length > 0;
  const showPanel = isFocused && (query.length > 0 || recentSearches.length > 0);

  const rememberSearch = (term) => {
    const clean = String(term ?? '').trim();
    if (!clean) return;
    const next = [clean, ...recentSearches.filter((item) => normalize(item) !== normalize(clean))].slice(0, 5);
    setRecentSearches(next);
    writeStorage(RECENT_SEARCH_KEY, next);
  };

  const submitSearch = (event) => {
    event?.preventDefault();
    const term = query.trim();
    if (!term) return;
    rememberSearch(term);
    navigate(`/search?q=${encodeURIComponent(term)}`);
    setIsFocused(false);
    onNavigate?.();
  };

  const openProduct = (product) => {
    rememberSearch(query.trim() || product.name);
    navigate(`/product/${product.id}`);
    setIsFocused(false);
    onNavigate?.();
  };

  const clearSearches = () => {
    setRecentSearches([]);
    writeStorage(RECENT_SEARCH_KEY, []);
  };

  return (
    <div className={`search-autocomplete ${className}`.trim()}>
      <form role="search" onSubmit={submitSearch} className="search-field">
        <Search aria-hidden="true" size={17} className="shrink-0" />
        <input
          {...props}
          autoFocus={autoFocus}
          aria-label="Search products and brands"
          aria-expanded={showPanel}
          aria-controls="trendora-search-suggestions"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => window.setTimeout(() => setIsFocused(false), 160)}
          onKeyDown={(event) => { if (event.key === 'Escape') { setIsFocused(false); event.currentTarget.blur(); } }}
          placeholder="Search for brands, products..."
        />
        {query ? <button type="button" aria-label="Clear search" onMouseDown={(event) => event.preventDefault()} onClick={() => { setQuery(''); setIsFocused(true); }} className="search-clear"><X size={15} /></button> : <kbd className="search-shortcut hidden rounded-md px-1.5 py-0.5 text-[9px] xl:block">⌘ K</kbd>}
      </form>

      {showPanel && (
        <div id="trendora-search-suggestions" className="search-suggestions" role="listbox" aria-label="Search suggestions">
          {normalizedQuery.length < 2 && recentSearches.length > 0 && <div className="search-suggestion-heading"><span>RECENT SEARCHES</span><button type="button" onMouseDown={(event) => event.preventDefault()} onClick={clearSearches}>CLEAR</button></div>}
          {normalizedQuery.length < 2 && recentSearches.map((term) => <button key={term} type="button" className="search-suggestion" onMouseDown={(event) => event.preventDefault()} onClick={() => { setQuery(term); rememberSearch(term); navigate(`/search?q=${encodeURIComponent(term)}`); setIsFocused(false); onNavigate?.(); }}><Clock3 size={14}/><span>{term}</span><ArrowUpRight size={13}/></button>)}
          {normalizedQuery.length >= 2 && suggestions.products.map((product) => <button key={product.id} type="button" className="search-suggestion search-suggestion-product" onMouseDown={(event) => event.preventDefault()} onClick={() => openProduct(product)}><img src={product.images[0]} alt="" loading="lazy"/><span><strong>{product.brand}</strong><span>{product.name}</span></span><ArrowUpRight size={13}/></button>)}
          {normalizedQuery.length >= 2 && suggestions.brands.map((brand) => <Link key={brand.name} to={`/search?brand=${encodeURIComponent(brand.name)}`} className="search-suggestion" onMouseDown={(event) => event.preventDefault()} onClick={() => { rememberSearch(brand.name); setIsFocused(false); onNavigate?.(); }}><span className="search-suggestion-brand">{brand.name}</span><span>Shop the label</span><ArrowUpRight size={13}/></Link>)}
          {normalizedQuery.length >= 2 && !hasSuggestions && <p className="search-suggestion-empty">No close matches. Press Enter to search the full catalogue.</p>}
          {normalizedQuery.length >= 2 && <button type="button" className="search-all-results" onMouseDown={(event) => event.preventDefault()} onClick={submitSearch}>VIEW ALL RESULTS FOR “{query.trim()}” <ArrowUpRight size={13}/></button>}
        </div>
      )}
    </div>
  );
}
