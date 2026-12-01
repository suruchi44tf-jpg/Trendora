import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ImageReveal from '../animations/ImageReveal.jsx';

const campaigns=[
  {name:'THE CITY RUNNER',chapter:'CAMPAIGN 01 — MOVEMENT',title:'The long way|home.',copy:'Performance pieces made for the everyday.',image:'photo-1542291026-7eec264c27ff',to:'/collections'},
  {name:'AFTER HOURS',chapter:'CAMPAIGN 02 — EXPRESSION',title:'Out past|ordinary.',copy:'A sharper edit for wherever the night leads.',image:'photo-1525507119028-ed4c629a60a3',to:'/collections'},
];
export default function PromotionalBanners(){return <section className="home-section campaign-section"><div className="section-heading-row"><div><p className="eyebrow-muted">IN MOTION, IN SEASON</p><h2 className="editorial-section-title">Stories in <em>style.</em></h2></div><p className="section-note">A closer look at this season’s<br className="hidden md:block"/> defining moods.</p></div><div className="campaign-grid">{campaigns.map((item)=><article key={item.name} className="campaign-banner"><ImageReveal className="campaign-image-reveal" parallax><img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1400&q=88`} alt={`${item.name} fashion campaign`} loading="lazy"/></ImageReveal><span className="campaign-overlay"/><div className="campaign-copy"><p className="campaign-chapter">{item.chapter}</p><h3>{item.title.split('|').map((part,index)=><span key={part}>{index>0&&<br/>}{part}</span>)}</h3><p className="campaign-description">{item.copy}</p><Link to={item.to} className="campaign-link">DISCOVER THE STORY <ArrowUpRight size={14}/></Link></div><span className="campaign-edition">T / {item.name}</span></article>)}</div></section>}
