import TrendingProducts from './TrendingProducts.jsx';
import { products } from '../../data/products.js';

export default function RecentlyAdded(){
  const recent=products.filter(product=>product.isNew).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,3);
  return <TrendingProducts title="Just arrived" eyebrow="FRESH FROM THE LABELS" items={recent}/>;
}
