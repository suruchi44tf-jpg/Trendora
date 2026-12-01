import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { products } from '../../data/products.js';

export default function BrandCard({brand}) {
  const count=products.filter(product=>product.brand===brand.name).length;
  return <Link to={`/search?brand=${encodeURIComponent(brand.name)}`} className="directory-brand-card"><span className={`directory-brand-wordmark ${brand.className??''}`}>{brand.name}</span><span className="directory-brand-category">{brand.category} · {count} {count===1?'piece':'pieces'}</span><span className="directory-brand-description">{brand.description}</span><ArrowUpRight aria-hidden="true" size={14} className="directory-brand-arrow"/></Link>;
}
