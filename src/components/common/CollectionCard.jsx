import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CollectionCard({collection}) {
  return <article className="lookbook-card"><Link to={`/collections/${encodeURIComponent(collection.slug)}`} className="lookbook-image"><img src={collection.image} alt={`${collection.title} collection`} loading="lazy"/><span className="lookbook-index">{collection.index}</span></Link><div className="lookbook-copy"><p className="eyebrow-muted">{collection.label}</p><h2>{collection.title}</h2><p>{collection.description}</p><Link to={`/collections/${encodeURIComponent(collection.slug)}`} className="text-link">SHOP THE COLLECTION <ArrowUpRight size={13}/></Link></div></article>;
}
