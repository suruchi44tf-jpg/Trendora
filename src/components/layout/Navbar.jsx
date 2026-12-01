import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, m as motion } from 'motion/react';
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, UserRound, X } from 'lucide-react';
import SearchBar from '../common/SearchBar.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useWishlist } from '../../context/WishlistContext.jsx';
import { menuVariants } from '../../animations/variants.js';
import { revealTransition } from '../../animations/transitions.js';
import useReducedMotion from '../../animations/hooks/useReducedMotion.js';

function HangerMark() {
  return <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0" style={{color:'var(--accent)'}}><path d="M18 11.5a3.5 3.5 0 1 1 3.5-3.5M18 11.5v3l-12 8.1c-1.3.9-.7 2.9.9 2.9h22.2c1.6 0 2.2-2 .9-2.9L18 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const navItems = [
  ['MEN', '/men'], ['WOMEN', '/women'], ['BRANDS', '/brands'],
  ['COLLECTIONS', '/collections'], ['NEW ARRIVALS', '/new-arrivals'], ['SALE', '/sale'],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const {theme,toggleTheme}=useTheme();
  const {itemCount}=useCart();
  const {count:wishlistCount}=useWishlist();
  const reducedMotion=useReducedMotion();
  return <div className="site-nav-shell sticky top-0 z-40">
    <div className="announcement-strip">COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹999</div>
    <header id="top" className="border-b theme-border">
      <div className="navbar-inner mx-auto max-w-[1720px]">
        <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="navbar-menu-toggle nav-icon-button">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        <Link to="/" className="navbar-logo" aria-label="Trendora home"><HangerMark/><span className="wordmark">TREN<span>DORA</span></span></Link>
        <nav aria-label="Main navigation" className="navbar-main-nav">{navItems.map(([label,to])=><NavLink key={label} to={to} className={({isActive})=>`top-nav-link ${isActive?'top-nav-link-active':''}`}>{label}</NavLink>)}</nav>
        <div className="navbar-actions">
          <button type="button" aria-label={searchOpen?'Close search':'Open search'} aria-expanded={searchOpen} onClick={()=>setSearchOpen(!searchOpen)} className="nav-icon-button">{searchOpen?<X size={19}/>:<Search size={19}/>}</button>
          <button type="button" aria-label={`Switch to ${theme==='light'?'dark':'light'} mode`} aria-pressed={theme==='dark'} onClick={toggleTheme} className="nav-icon-button theme-toggle"><span className="sr-only">Current theme: {theme}</span>{theme==='light'?<Sun size={19} aria-hidden="true"/>:<Moon size={19} aria-hidden="true"/>}</button>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishlistCount} ${wishlistCount===1?'saved piece':'saved pieces'}`} className="nav-icon-button relative"><Heart size={19}/>{wishlistCount>0&&<span className="bag-count">{wishlistCount}</span>}</Link>
          <Link to="/cart" aria-label={`Shopping bag, ${itemCount} ${itemCount===1?'item':'items'}`} className="nav-icon-button relative"><ShoppingBag size={19}/>{itemCount>0&&<span className="bag-count">{itemCount}</span>}</Link>
          <Link to="/account" aria-label="Account" className="nav-icon-button account-toggle"><UserRound size={19}/></Link>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {searchOpen&&<motion.div key="search" initial={reducedMotion?false:{opacity:0,y:-7}} animate={{opacity:1,y:0}} exit={reducedMotion?undefined:{opacity:0,y:-5}} transition={revealTransition} className="border-t theme-border px-5 py-3 sm:px-8 lg:px-12"><SearchBar autoFocus onNavigate={()=>setSearchOpen(false)} className="mx-auto max-w-2xl border-0 bg-transparent px-0"/></motion.div>}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {menuOpen&&<motion.nav key="mobile-menu" aria-label="Mobile navigation" variants={menuVariants} initial={reducedMotion?false:'hidden'} animate="visible" exit={reducedMotion?undefined:'exit'} transition={revealTransition} style={{overflow:'hidden'}} className="mobile-nav border-t theme-border px-5 py-4"><div className="mx-auto grid max-w-xl grid-cols-2 gap-x-8">{navItems.map(([label,to],index)=><motion.div key={label} initial={reducedMotion?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{...revealTransition,delay:reducedMotion?0:index*.035}}><NavLink onClick={()=>setMenuOpen(false)} to={to} className="mobile-nav-link">{label}</NavLink></motion.div>)}</div></motion.nav>}
      </AnimatePresence>
    </header>
  </div>;
}
