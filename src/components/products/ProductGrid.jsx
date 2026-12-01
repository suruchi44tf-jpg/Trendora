import ProductCard from './ProductCard.jsx';

export default function ProductGrid({products=[],emptyMessage='No pieces match these filters.'}) {
  if(!products.length) return <div className="catalog-empty"><p>{emptyMessage}</p><span>Try changing one or more filters.</span></div>;
  return <div className="catalog-product-grid">{products.map(product=><ProductCard key={product.id} product={product}/>)}</div>;
}
