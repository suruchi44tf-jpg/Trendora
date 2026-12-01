import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero.jsx';
import CategoryCard from '../components/common/CategoryCard.jsx';
import CollectionCard from '../components/common/CollectionCard.jsx';
import ProductFilters from '../components/products/ProductFilters.jsx';
import ProductSorting from '../components/products/ProductSorting.jsx';
import ProductGrid from '../components/products/ProductGrid.jsx';
import useCatalog from '../hooks/useCatalog.js';
import { products as catalog } from '../data/products.js';
import { brands } from '../data/brands.js';
import { menCategories,collections } from '../data/catalogPages.js';
import { sortProducts } from '../utils/catalog.js';

const edits=[collections[1],collections[4],collections[0]];
const menEdits=[['T-Shirts','Everyday layers'],['Shirts','A sharper silhouette'],['Jeans','The original uniform'],['Trousers','Easy structure'],['Jackets','An outer layer'],['Sneakers','Grounded in motion'],['Watches','Time well spent'],['Accessories','The finishing detail']];
const menBrands=brands.filter(brand=>['Nike','Adidas','Puma','Levi’s','Tommy Hilfiger','Calvin Klein','New Balance','The North Face'].includes(brand.name));

export default function Men() {
  const [searchParams]=useSearchParams();
  const categoryParam=searchParams.get('category')??'all';
  const menProducts=useMemo(()=>catalog.filter(product=>product.gender==='men'),[]);
  const {filters,setFilters,sortBy,setSortBy,visibleProducts}=useCatalog(menProducts,{category:categoryParam});
  useEffect(()=>setFilters(current=>({...current,category:categoryParam})),[categoryParam,setFilters]);
  return <div className="shop-page shop-page-men"><PageHero eyebrow="THE MEN’S EDIT · AUTUMN / WINTER 25" title={<>THE MODERN<br/>MAN<span>.</span></>} description="Style is an attitude. Dress accordingly." image="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=2200&q=90" alt="Men’s contemporary streetwear editorial" position="center 35%" size="large" ctaLabel="SHOP THE COLLECTION" ctaTo="#product-list" className="men-page-hero"/>
    <div className="page-content"><section className="shop-category-nav" aria-label="Men’s categories">{menEdits.map(([name,subtitle],index)=><CategoryCard key={name} category={{name,subtitle,index:String(index+1).padStart(2,'0'),to:`/men?category=${encodeURIComponent(name)}#product-list`}}/>)}</section>
      <section className="shop-page-section"><div className="section-heading-row"><div><p className="eyebrow-muted">A WARDROBE, WELL CONSIDERED</p><h2 className="editorial-section-title">The new <em>foundations.</em></h2></div><Link to="/collections" className="text-link">VIEW ALL EDITS <span>↗</span></Link></div><div className="shop-feature-grid">{edits.map(collection=><CollectionCard collection={collection} key={collection.slug}/>)}</div></section>
      <section className="shop-page-section"><div className="section-heading-row"><div><p className="eyebrow-muted">THE CURRENT ROTATION</p><h2 className="editorial-section-title">Trending in <em>menswear.</em></h2></div><Link to="#product-list" className="text-link">SHOP ALL <span>↗</span></Link></div><ProductGrid products={sortProducts(menProducts.filter(product=>product.collectionTags.includes('Trending Now')),'recommended').slice(0,4)}/></section>
      <section className="brand-inline-section"><div><p className="eyebrow-muted">THE LABELS WEAR WELL</p><h2>In good <em>company.</em></h2></div><div className="brand-inline-list">{menBrands.map(brand=><Link key={brand.name} to="/brands" className={brand.className}>{brand.name}</Link>)}</div></section>
      <section className="mens-campaigns"><Link to="/collections?edit=urban-streetwear" className="mens-campaign mens-campaign-street"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1300&q=88" alt="Streetwear styling editorial" loading="lazy"/><span/><div><p className="eyebrow-muted">01 / OFF THE CLOCK</p><h2>Street,<br/><em>considered.</em></h2><span className="text-link">EXPLORE STREETWEAR ↗</span></div></Link><Link to="/collections?edit=office-edit" className="mens-campaign mens-campaign-formal"><img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1300&q=88" alt="Modern formalwear editorial" loading="lazy"/><span/><div><p className="eyebrow-muted">02 / THE WORKING EDIT</p><h2>Formal,<br/><em>reframed.</em></h2><span className="text-link">EXPLORE TAILORING ↗</span></div></Link></section>
      <section className="shop-page-section" id="product-list"><div className="catalog-page-heading"><div><p className="eyebrow-muted">THE COMPLETE MEN’S EDIT</p><h2 className="editorial-section-title">Shop <em>menswear.</em></h2><p className="catalog-result-count">{visibleProducts.length} pieces to make your own</p></div><ProductSorting value={sortBy} onChange={event=>setSortBy(event.target.value)}/></div><ProductFilters filters={filters} onChange={setFilters} products={menProducts} categories={menCategories}/><ProductGrid products={visibleProducts}/></section>
    </div></div>;
}
