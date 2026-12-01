import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, m as motion } from 'motion/react';
import { Eye, EyeOff, LogOut, UserRound } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useReducedMotion from '../animations/hooks/useReducedMotion.js';
import SketchDraw from '../components/common/SketchDraw.jsx';
import { AUTH_INTRO_TIMING, SkipIntroButton } from '../components/common/FashionIntro.jsx';
import { SKETCH_DRAW_SECONDS } from '../data/sketchStrokes.js';
import { getMyOrders } from '../utils/api.js';

// Open /login?intro=1 to force the intro even when "reduce motion" is on.
function isIntroForced() {
  return typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('intro') === '1';
}

// The intro plays every time the login / sign up page is opened. Switching between
// Sign in and Create account sets a short window in which the page remount skips it.
let skipIntroUntil = 0;

function shouldShowIntro(reducedMotion) {
  if (typeof window === 'undefined' || Date.now() < skipIntroUntil) return false;
  return isIntroForced() || !reducedMotion;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.04, staggerChildren: 0.075 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.2, 0.7, 0.25, 1] } },
};

function TrendoraMark() {
  return <span className="auth-brand-lockup"><svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 11.5a3.5 3.5 0 1 1 3.5-3.5M18 11.5v3l-12 8.1c-1.3.9-.7 2.9.9 2.9h22.2c1.6 0 2.2-2 .9-2.9L18 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span>TREN<span>DORA</span></span></span>;
}

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, authReady, login, signup, logout } = useAuth();
  const { showToast } = useToast();
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState(() => location.pathname === '/signup' ? 'signup' : 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [fields, setFields] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orders, setOrders] = useState([]);
  const layoutRef = useRef(null);
  const panelRef = useRef(null);
  // null = no intro | 'draw' = sketch card drawing in the centre | 'move' = cards gliding into place
  const [intro, setIntro] = useState(() => (!user && shouldShowIntro(reducedMotion) ? 'draw' : null));

  const isSignup = mode === 'signup';

  useEffect(() => {
    setMode(location.pathname === '/signup' ? 'signup' : 'login');
  }, [location.pathname]);

  const skipIntro = useCallback(() => setIntro(null), []);

  // Work out how far the sketch card must sit from its final spot to start centred on screen.
  useLayoutEffect(() => {
    if (intro !== 'draw' || !layoutRef.current || !panelRef.current) return;
    // Measure the card in its natural spot (React dev mode runs this twice, so ignore any transform already applied).
    const panelEl = panelRef.current;
    panelEl.style.transform = 'none';
    const panel = panelEl.getBoundingClientRect();
    panelEl.style.transform = '';
    const topOffset = document.querySelector('main')?.getBoundingClientRect().top ?? 0;
    const stacked = window.innerWidth <= 900;
    const scale = Math.max(1, Math.min(AUTH_INTRO_TIMING.scale, (window.innerWidth - 32) / panel.width));
    const x = window.innerWidth / 2 - (panel.left + panel.width / 2);
    const y = stacked ? (topOffset + window.innerHeight) / 2 - (panel.top + panel.height / 2) : 0;
    const style = layoutRef.current.style;
    style.setProperty('--intro-x', `${Math.round(x)}px`);
    style.setProperty('--intro-y', `${Math.round(y)}px`);
    style.setProperty('--intro-scale', String(scale));
    style.setProperty('--intro-move', `${AUTH_INTRO_TIMING.move}s`);
  }, [intro]);

  // draw -> move -> done, all driven by timers so nothing can get out of sync.
  useEffect(() => {
    if (intro === 'draw') {
      const timer = window.setTimeout(() => setIntro('move'), (SKETCH_DRAW_SECONDS + 0.4 + AUTH_INTRO_TIMING.hold) * 1000);
      return () => window.clearTimeout(timer);
    }
    if (intro === 'move') {
      const timer = window.setTimeout(() => setIntro(null), (AUTH_INTRO_TIMING.move + 0.15) * 1000);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [intro]);

  useEffect(() => {
    if (!intro) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') skipIntro(); };
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden'; // no scrolling while the cards are moving
    window.addEventListener('keydown', onKeyDown);
    return () => { window.removeEventListener('keydown', onKeyDown); root.style.overflow = previousOverflow; };
  }, [intro, skipIntro]);

  useEffect(() => {
    if (((reducedMotion && !isIntroForced()) || user) && intro) skipIntro();
  }, [reducedMotion, user, intro, skipIntro]);

  // The form fields stagger in once the cards start moving.
  const formReady = intro !== 'draw';

  const changeMode = (nextMode) => {
    if (nextMode === mode) return;
    skipIntroUntil = Date.now() + 3000;
    setMode(nextMode);
    setShowPassword(false);
    navigate(nextMode === 'signup' ? '/signup' : '/login');
  };

  useEffect(() => {
    if (!user) { setOrders([]); return undefined; }
    let active = true;
    getMyOrders().then(({ orders: savedOrders }) => { if (active) setOrders(savedOrders); }).catch(() => {});
    return () => { active = false; };
  }, [user?.id]);

  const submit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const result = isSignup ? await signup(fields) : await login(fields);
      if (!result.ok) { showToast(result.message, 'info'); return; }
      showToast(isSignup ? 'Your account is ready.' : 'You are signed in.', 'success');
      navigate('/account');
    } finally {
      setIsSubmitting(false);
    }
  };

  const motionVariants = reducedMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : itemVariants;

  return (
    <div className="page-content account-page auth-page" data-intro={intro ?? undefined}>
      <div ref={layoutRef} className="auth-layout" aria-hidden={intro ? true : undefined} inert={intro ? '' : undefined}>
        <aside ref={panelRef} className="auth-fashion-panel" aria-label="Trendora fashion illustration">
          <div className="auth-fashion-heading">
            <Link to="/" className="auth-brand-link" aria-label="Trendora home"><TrendoraMark /></Link>
            <p className="auth-fashion-tagline">Wear Better. <em>Live Bolder.</em></p>
          </div>
          <div className="auth-sketch"><SketchDraw animated={Boolean(intro)} /></div>
          <p className="auth-fashion-caption">A STUDY IN PERSONAL STYLE <span>— TRENDORA</span></p>
          <span className="auth-fashion-index" aria-hidden="true">01 / THE NEW FORM</span>
        </aside>

        <div className="auth-panel">
          {user ? (
            <motion.section className="account-profile auth-card" variants={containerVariants} initial={formReady ? false : 'hidden'} animate={formReady ? 'visible' : 'hidden'}>
              <motion.span variants={motionVariants} className="account-profile-icon"><UserRound size={24} /></motion.span>
              <motion.p variants={motionVariants} className="eyebrow-muted">YOUR TRENDORA ACCOUNT</motion.p>
              <motion.h1 variants={motionVariants} className="editorial-section-title">Welcome, <em>{user.name}.</em></motion.h1>
              <motion.p variants={motionVariants} className="account-email">{user.email}</motion.p>
              <motion.nav variants={motionVariants} className="account-links" aria-label="Account links"><Link to="/wishlist">Your wishlist ↗</Link><Link to="/cart">Your shopping bag ↗</Link></motion.nav>
              <motion.section variants={motionVariants} className="account-orders"><h2>Recent orders</h2>{orders.length ? orders.map((order) => <div key={order._id} className="account-order-row"><span>{order.reference}<small>{new Date(order.createdAt).toLocaleDateString()}</small></span><strong>₹{new Intl.NumberFormat('en-IN').format(order.total)}</strong></div>) : <p className="demo-data-note">Your orders will appear here.</p>}</motion.section>
              <motion.button variants={motionVariants} type="button" className="product-detail-save account-logout" onClick={() => { logout(); showToast('You have signed out.', 'info'); }}><LogOut size={15} /> SIGN OUT</motion.button>
              <motion.p variants={motionVariants} className="demo-data-note">Your account, saved bag, wishlist, and order history are linked to this account.</motion.p>
            </motion.section>
          ) : (
            <motion.section className="account-form-card auth-card" variants={containerVariants} initial={formReady ? false : 'hidden'} animate={formReady ? 'visible' : 'hidden'}>
              <motion.p variants={motionVariants} className="eyebrow-muted">A MORE PERSONAL EDIT</motion.p>
              <motion.h1 variants={motionVariants} className="editorial-section-title">{isSignup ? <>Join the <em>conversation.</em></> : <>Welcome <em>back.</em></>}</motion.h1>
              <motion.p variants={motionVariants} className="account-intro">{isSignup ? 'Create an account to keep your bag and saved pieces with you.' : 'Sign in to pick up where you left off.'}</motion.p>
              <motion.div variants={motionVariants} className="account-mode-switch" role="tablist" aria-label="Account access">
                <button type="button" role="tab" aria-selected={!isSignup} className={!isSignup ? 'active' : ''} onClick={() => changeMode('login')}>SIGN IN</button>
                <button type="button" role="tab" aria-selected={isSignup} className={isSignup ? 'active' : ''} onClick={() => changeMode('signup')}>CREATE ACCOUNT</button>
              </motion.div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={mode} variants={containerVariants} initial={formReady ? false : 'hidden'} animate={formReady ? 'visible' : 'hidden'} exit={reducedMotion ? undefined : { opacity: 0, y: -5 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
                  <form onSubmit={submit} className="account-form" noValidate>
                    {isSignup && <motion.label variants={motionVariants}>Full name<input autoComplete="name" required minLength="2" value={fields.name} onChange={(event) => setFields({ ...fields, name: event.target.value })} /></motion.label>}
                    <motion.label variants={motionVariants}>Email address<input type="email" autoComplete="email" required value={fields.email} onChange={(event) => setFields({ ...fields, email: event.target.value })} /></motion.label>
                    <motion.label variants={motionVariants}>Password<span className="password-field"><input type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} required minLength="8" value={fields.password} onChange={(event) => setFields({ ...fields, password: event.target.value })} /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} onClick={() => setShowPassword((current) => !current)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></motion.label>
                    {isSignup && <motion.label variants={motionVariants}>Confirm password<input type={showPassword ? 'text' : 'password'} autoComplete="new-password" required minLength="8" value={fields.confirmPassword} onChange={(event) => setFields({ ...fields, confirmPassword: event.target.value })} /></motion.label>}
                    <motion.button variants={motionVariants} type="submit" disabled={isSubmitting || !authReady} className="product-detail-add">{isSubmitting ? 'PLEASE WAIT…' : isSignup ? 'CREATE ACCOUNT' : 'SIGN IN'}</motion.button>
                  </form>
                  <motion.p variants={motionVariants} className="demo-data-note">Passwords are protected and never saved as readable text.</motion.p>
                </motion.div>
              </AnimatePresence>
            </motion.section>
          )}
        </div>
      </div>

      {intro && <SkipIntroButton onSkip={skipIntro} />}
    </div>
  );
}
