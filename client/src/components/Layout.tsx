import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { portfolio as p } from '../data/portfolio';
import { routeMeta as meta } from '../data/routes';
import SocialLinks from './SocialLinks';
import { FlowerMark } from './Botanical';

const links = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/experience', 'Experience'],
  ['/contact', 'Contact'],
];
export default function Layout() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const current = meta[pathname];
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 60);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#20171d' : '#fffaf7');
    try {
      localStorage.setItem('portfolio-theme-v6', theme);
    } catch {
      /* Optional browser storage. */
    }
  }, [theme]);
  useEffect(() => {
    const info = meta[pathname];
    document.title = info?.title || 'Page not found — Aahana Shukla';
    const description = info?.description || 'This page could not be found.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', document.title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', description);
    const base = (
      import.meta.env.VITE_SITE_URL || 'https://aahana-0204.github.io/Portfolio-Aahana/'
    ).replace(/\/$/, '');
    const canonical = base + (pathname === '/' ? '/' : pathname);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical);
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.append(robots);
    }
    robots.setAttribute('content', info ? 'index,follow' : 'noindex,follow');
    if (location.hash) {
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, location.hash]);
  useEffect(() => {
    if (!menu) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenu(false);
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
    };
  }, [menu]);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <m.div className="reading-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} ref={header}>
        <Link className="brand" to="/" onClick={() => setMenu(false)}>
          <span className="brand-seal" aria-hidden="true">
            <FlowerMark />
            <span>as</span>
          </span>
          <span>
            Aahana Shukla<small>Software engineer</small>
          </span>
        </Link>
        <nav
          id="main-navigation"
          className={menu ? 'navigation is-open' : 'navigation'}
          aria-label="Main navigation"
        >
          {links.map(([href, label]) => (
            <NavLink to={href} end={href === '/'} onClick={() => setMenu(false)} key={href}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            <span aria-hidden="true">{theme === 'light' ? '◐' : '◑'}</span>
          </button>
          <a className="resume-link" href={`${import.meta.env.BASE_URL}${p.resume}`} download>
            Résumé <span>PDF</span>
          </a>
          <button
            className="menu-toggle"
            ref={menuButton}
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="main-navigation"
            aria-label={menu ? 'Close menu' : 'Open menu'}
          >
            {menu ? 'Close' : 'Menu'}
            <span aria-hidden="true">{menu ? '−' : '+'}</span>
          </button>
        </div>
      </header>
      <main id="main">
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              as<span>Opening the next chapter</span>
            </div>
          }
        >
          <m.div
            key={pathname}
            initial={reduced || pathname === '/' ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <Outlet />
          </m.div>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="footer-main page-width">
          <div>
            <Link className="footer-name" to="/">
              Aahana <em>Shukla.</em>
            </Link>
            <p>Thoughtful systems. Considered experiences.</p>
          </div>
          <div className="footer-links">
            <Link to="/work">Selected work</Link>
            <Link to="/contact">Start a conversation</Link>
            <a href={`${import.meta.env.BASE_URL}${p.resume}`} download>
              Download résumé
            </a>
          </div>
          <div className="footer-profile-column">
            <p className="eyebrow">A few places to find me</p>
            <SocialLinks placement="footer" />
            <a className="footer-email" href={`mailto:${p.email}`}>
              Email me directly &#8599;
            </a>
          </div>
        </div>
        <div className="footer-bottom page-width">
          <span>
            © {new Date().getFullYear()} {p.name}
          </span>
          <span>Built with care, from Delhi NCR.</span>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
            }
          >
            Back to top
          </button>
        </div>
      </footer>
      <span className="sr-only" role="status" aria-live="polite">
        {current?.title || 'Page not found'}
      </span>
    </div>
  );
}
