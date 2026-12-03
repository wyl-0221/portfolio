import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { profile } from '../../data/profile';

export function SiteLayout() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  const explorer = pathname === '/';

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash === '#contact' && pathname === '/about') {
      const contact = document.getElementById('contact');
      contact?.focus({ preventScroll: true });
      contact?.scrollIntoView();
    } else if (changedPage && !hash) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className={explorer ? 'site-frame explorer-frame' : 'site-frame'}>
      <a className="skip-link" href="#main-content">跳至主要内容</a>
      <header className="site-header">
        <div className="site-brand">
          <Link className="site-brand-name" to="/">{profile.name ?? 'Spatial Design Archive'}</Link>
          <span className="site-identity">{profile.headline}</span>
        </div>
        <nav aria-label="主导航">
          <div className="site-nav-pages">
            <NavLink to="/" end>Explorer</NavLink>
            <NavLink to="/index">Index</NavLink>
            <NavLink to="/lab">Lab</NavLink>
            <NavLink to="/about" end>About</NavLink>
          </div>
          <Link className="site-contact" to="/about#contact">Contact</Link>
        </nav>
      </header>
      <main id="main-content" className={explorer ? 'explorer-main' : undefined} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
