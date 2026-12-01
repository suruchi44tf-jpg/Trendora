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
import { womenCategories,collections } from '../data/catalogPages.js';
import { sortProducts } from '../utils/catalog.js';

const categoryMeta=[['Dresses','For every entrance'],['Tops','The everyday edit'],['Jeans','A better fit'],['Ethnic Wear','Tradition, reimagined'],['Footwear','Start from the ground up'],['Bags','Carry your point of view'],['Jewellery','Small, considered details'],['Accessories','The final layer']];
const edits=[collections[7],collections[0],collections[5]];
const womenBrands=brands.filter(brand=>['Zara','H&M','Mango','Gucci','Prada','Calvin Klein','COS','Ralph Lauren'].includes(brand.name));

export default function Women(){
  const [searchParams]=useSearchParams();
  const categoryParam=searchParams.get('category')??'all';
  const womenProducts=useMemo(()=>catalog.filter(product=>product.gender==='women'),[]);
  const {filters,setFilters,sortBy,setSortBy,visibleProducts}=useCatalog(womenProducts,{category:categoryParam});
  useEffect(()=>setFilters(current=>({...current,category:categoryParam})),[categoryParam,setFilters]);
  return <div className="shop-page shop-page-women"><PageHero eyebrow="THE WOMEN’S EDIT · A NEW SEASON" title={<>BE YOUR<br/><em>OWN ICON.</em></>} description="Discover fashion that speaks your language." image="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90" alt="Women's fashion editorial in a sculptural evening look" position="center 32%" size="large" ctaLabel="SHOP THE EDIT" ctaTo="#product-list" className="women-page-hero"/>
    <div className="page-content"><section className="shop-category-nav" aria-label="Women’s categories">{categoryMeta.map(([name,subtitle],index)=><CategoryCard key={name} category={{name,subtitle,index:String(index+1).padStart(2,'0'),to:`/women?category=${encodeURIComponent(name)}#product-list`}}/>)}</section>
      <section className="shop-page-section"><div className="section-heading-row"><div><p className="eyebrow-muted">THE SEASON, IN HER OWN WORDS</p><h2 className="editorial-section-title">A wardrobe in <em>motion.</em></h2></div><Link to="/collections" className="text-link">DISCOVER ALL EDITS ↗</Link></div><div className="shop-feature-grid">{edits.map(collection=><CollectionCard key={collection.slug} collection={collection}/>)}</div></section>
      <section className="shop-page-section"><div className="section-heading-row"><div><p className="eyebrow-muted">NEW-SEASON NOTES</p><h2 className="editorial-section-title">Just came <em>into view.</em></h2></div><Link to="/new-arrivals" className="text-link">SEE WHAT’S NEW ↗</Link></div><ProductGrid products={sortProducts(womenProducts.filter(product=>product.isNew),'newest').slice(0,4)}/></section>
      <section className="brand-inline-section"><div><p className="eyebrow-muted">THE LABELS IN HER ROTATION</p><h2>Women of <em>style.</em></h2></div><div className="brand-inline-list">{womenBrands.map(brand=><Link key={brand.name} to="/brands" className={brand.className}>{brand.name}</Link>)}</div></section>
      <section className="occasion-editorial"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=90" alt="Occasionwear editorial with expressive evening styling" loading="lazy"/><span className="occasion-overlay"/><div><p className="eyebrow-muted">DRESSED FOR THE MOMENT</p><h2>Make an<br/><em>entrance.</em></h2><p>Occasion dressing with a point of view.</p><Link to="/collections?edit=festive-edit" className="text-link">EXPLORE OCCASIONWEAR ↗</Link></div></section>
      <section className="shop-page-section" id="product-list"><div className="catalog-page-heading"><div><p className="eyebrow-muted">THE COMPLETE WOMEN’S EDIT</p><h2 className="editorial-section-title">Shop <em>womenswear.</em></h2><p className="catalog-result-count">{visibleProducts.length} pieces to make your own</p></div><ProductSorting value={sortBy} onChange={event=>setSortBy(event.target.value)}/></div><ProductFilters filters={filters} onChange={setFilters} products={womenProducts} categories={womenCategories}/><ProductGrid products={visibleProducts}/></section></div></div>;
}
