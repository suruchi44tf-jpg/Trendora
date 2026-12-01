import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryCard({category}) {
  return <Link to={category.to} className="shop-category-card"><span className="shop-category-index">{category.index}</span><span className="shop-category-copy"><span>{category.name}</span><ArrowRight size={14}/></span></Link>;
}
