import HeroSection from '../components/home/HeroSection.jsx';
import BrandSection from '../components/home/BrandSection.jsx';
import CategorySection from '../components/home/CategorySection.jsx';
import FeaturedCollections from '../components/home/FeaturedCollections.jsx';
import TrendingProducts from '../components/home/TrendingProducts.jsx';
import PromotionalBanners from '../components/home/PromotionalBanners.jsx';
import TrendingBrands from '../components/home/TrendingBrands.jsx';
import RecentlyAdded from '../components/home/RecentlyAdded.jsx';
import NewsletterSignup from '../components/home/NewsletterSignup.jsx';
import ServiceBenefits from '../components/home/ServiceBenefits.jsx';
import { products } from '../data/products.js';
import Reveal from '../components/animations/Reveal.jsx';

export default function Home() {
  return <>
    <HeroSection/>
    <div className="home-content"><Reveal><BrandSection/></Reveal><Reveal delay={60}><ServiceBenefits/></Reveal><Reveal><CategorySection/></Reveal><Reveal><FeaturedCollections/></Reveal><Reveal><TrendingProducts/></Reveal><Reveal><TrendingProducts title="Editor’s selection" eyebrow="A FEW THINGS WE LOVE" items={products.filter(product=>product.isFeatured)}/></Reveal><Reveal><TrendingProducts title="Best sellers" eyebrow="THE MOST-LOVED PIECES" items={products.filter(product=>product.isBestSeller)}/></Reveal><Reveal><PromotionalBanners/></Reveal><Reveal><div className="home-two-column"><TrendingBrands/><RecentlyAdded/></div></Reveal></div>
    <Reveal><NewsletterSignup/></Reveal>
  </>;
}
