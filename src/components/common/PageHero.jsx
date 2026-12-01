import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHero({eyebrow,title,description,image,alt,ctaLabel,ctaTo,position='center',size='standard',className=''}) {
  return <section className={`page-hero ${size==='large'?'page-hero-large':''} ${className}`}><img className="page-hero-image" src={image} alt={alt??''} style={{objectPosition:position}}/><span className="page-hero-overlay"/><div className="page-hero-copy"><p className="page-hero-eyebrow">{eyebrow}</p><h1>{title}</h1>{description&&<p className="page-hero-description">{description}</p>}{ctaLabel&&ctaTo&&<Link to={ctaTo} className="editorial-cta editorial-cta-light mt-7">{ctaLabel}<ArrowRight size={14}/></Link>}</div></section>;
}
