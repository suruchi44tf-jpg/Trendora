import { Link } from 'react-router-dom';
import { brands } from '../../data/brands.js';

export default function BrandSection() {
  return <section className="brand-strip" aria-label="Featured fashion brands"><div className="brand-strip-label"><span className="eyebrow-muted">A FEW NAMES WE KEEP CLOSE</span></div><div className="brand-strip-list">{brands.map((brand)=><Link key={brand.name} to="/brands" aria-label={`Discover ${brand.name}`} className={`brand-wordmark ${brand.className}`}>{brand.name}</Link>)}</div></section>;
}
