import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { AnimatePresence } from 'motion/react';
import PageTransition from '../animations/PageTransition.jsx';
import ToastViewport from '../common/ToastViewport.jsx';

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    // A new page should begin at its own heading, especially when opening a product
    // from a lower product grid (otherwise the related-products area stays in view).
    window.scrollTo(0, 0);
  }, [pathname]);
  return <div className="app-shell min-h-screen w-full"><Navbar/><main className="app-main w-full min-w-0"><AnimatePresence mode="wait" initial={false}><PageTransition key={pathname} pageKey={pathname}><Outlet/></PageTransition></AnimatePresence></main><Footer/><ToastViewport/></div>;
}
