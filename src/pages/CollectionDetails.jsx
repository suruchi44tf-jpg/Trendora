import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero.jsx';
import ProductFilters from '../components/products/ProductFilters.jsx';
import ProductSorting from '../components/products/ProductSorting.jsx';
import ProductGrid from '../components/products/ProductGrid.jsx';
import useCatalog from '../hooks/useCatalog.js';
import { products } from '../data/products.js';
import { collections } from '../data/catalogPages.js';
import { getProductsByCollection } from '../utils/catalog.js';

export default function CollectionDetails() {
  const { slug } = useParams();
  const collection = collections.find((item) => item.slug === slug);
  const items = useMemo(() => collection ? getProductsByCollection(collection.title, products) : [], [collection]);
  const { filters, setFilters, sortBy, setSortBy, visibleProducts } = useCatalog(items);

  if (!collection) return <div className="page-content product-not-found"><p className="eyebrow-muted">THE LOOK HAS MOVED ON</p><h1 className="editorial-section-title">Collection <em>not found.</em></h1><Link to="/collections" className="text-link">VIEW ALL COLLECTIONS ↗</Link></div>;

  return <div className="collection-details-page"><PageHero eyebrow={collection.label} title={collection.title} description={collection.description} image={collection.image} alt={`${collection.title} fashion collection`} size="large" ctaLabel="SHOP THIS EDIT" ctaTo="#collection-products" /><div className="page-content"><section className="catalog-page-section" id="collection-products"><div className="catalog-page-heading"><div><p className="eyebrow-muted">CURATED FOR YOUR POINT OF VIEW</p><h2 className="editorial-section-title">The <em>{collection.title.toLowerCase()} edit.</em></h2><p className="catalog-result-count">{visibleProducts.length} pieces in this collection</p></div><ProductSorting value={sortBy} onChange={(event) => setSortBy(event.target.value)} /></div><ProductFilters filters={filters} onChange={setFilters} products={items} /><ProductGrid products={visibleProducts} emptyMessage="We’re still curating this edit. Explore the full collection." /></section></div></div>;
}
