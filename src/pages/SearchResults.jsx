import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import ProductFilters from '../components/products/ProductFilters.jsx';
import ProductSorting from '../components/products/ProductSorting.jsx';
import ProductGrid from '../components/products/ProductGrid.jsx';
import useCatalog from '../hooks/useCatalog.js';
import { products } from '../data/products.js';
import { brands } from '../data/brands.js';
import { normalizeText } from '../utils/productFilters.js';

export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const brandParam = params.get('brand') ?? '';
  const normalizedQuery = normalizeText(query);
  const matches = useMemo(() => products.filter((product) => !normalizedQuery || [product.name, product.brand, product.category, product.subcategory, product.description].some((value) => normalizeText(value).includes(normalizedQuery))), [normalizedQuery]);
  const { filters, setFilters, sortBy, setSortBy, visibleProducts } = useCatalog(matches, { brand: brandParam || 'all' });

  useEffect(() => {
    setFilters((current) => ({ ...current, brand: brandParam || 'all' }));
  }, [brandParam, setFilters]);

  const brand = brands.find((item) => item.name.toLowerCase() === brandParam.toLowerCase());
  const clearSearch = () => setParams({}, { replace: true });

  return (
    <div className="page-content search-results-page">
      <header className="search-results-heading">
        <p className="eyebrow-muted">THE TRENDORA CATALOGUE</p>
        <h1 className="editorial-section-title">{brand ? <>The <em>{brand.name}</em> edit.</> : <>Search <em>results.</em></>}</h1>
        <p className="catalog-result-count">{visibleProducts.length} pieces {query ? `for “${query}”` : brand ? `from ${brand.name}` : 'to explore'}</p>
        {(query || brandParam) && <button type="button" className="text-link search-reset" onClick={clearSearch}>CLEAR SEARCH <X size={13}/></button>}
      </header>

      {query && <section className="search-brand-matches" aria-label="Matching brands">
        {brands.filter((item) => item.name.toLowerCase().includes(normalizedQuery)).slice(0, 6).map((item) => <Link key={item.name} to={`/search?brand=${encodeURIComponent(item.name)}`} className="search-brand-chip"><Search size={12}/>{item.name}<span>SHOP ↗</span></Link>)}
      </section>}

      <section className="catalog-page-section">
        <div className="catalog-page-heading"><div><p className="eyebrow-muted">REFINE YOUR SEARCH</p><p className="catalog-result-count">{visibleProducts.length} matching pieces</p></div><ProductSorting value={sortBy} onChange={(event) => setSortBy(event.target.value)} /></div>
        <ProductFilters filters={filters} onChange={setFilters} products={matches} />
        <ProductGrid products={visibleProducts} emptyMessage={query || brandParam ? 'No pieces found for this search.' : 'Start with a search or explore our collections.'} />
      </section>
    </div>
  );
}
