import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { profile } from '../../data/profile';
import { LineIcon } from './LineIcon';

function SiteHeader({ casePage, contactPage, search }: { casePage: boolean; contactPage: boolean; search: string }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-brand" to="/" aria-label={profile.name + ' · 作品集首页'}>
          <span className="site-brand-mark" aria-hidden="true">W<span>.</span></span>
          <span className="site-brand-text">
            <span className="site-brand-name">{profile.name}</span>
            <span className="site-identity">{profile.headline}</span>
          </span>
        </Link>
        <nav aria-label="主导航">
          <div className="site-nav-pages">
            <NavLink to="/" end>Explorer</NavLink>
            {casePage ? <Link to={{ pathname: '/index', search }} aria-current="location">Index</Link> : <NavLink to="/index">Index</NavLink>}
            <NavLink to="/lab">Lab</NavLink>
            {contactPage ? <Link to="/about">About</Link> : <NavLink to="/about" end>About</NavLink>}
          </div>
          <Link className="site-contact ui-button" to="/about#contact" aria-current={contactPage ? 'location' : undefined}>
            <LineIcon name="mail" /> Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteLayout() {
  const { pathname, hash, search } = useLocation();
  const previousPath = useRef(pathname);
  const path = pathname.replace(/\/+$/, '') || '/';
  const explorer = path === '/';
  const contactPage = path === '/about' && hash === '#contact';

  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (contactPage) {
      const contact = document.getElementById('contact');
      contact?.focus({ preventScroll: true });
      contact?.scrollIntoView();
    } else if (changedPage && !hash) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, contactPage]);

  return (
    <div className={explorer ? 'site-frame explorer-frame' : 'site-frame'}>
      <a className="skip-link" href="#main-content">跳至主要内容</a>
      <SiteHeader casePage={path.startsWith('/projects/')} contactPage={contactPage} search={search} />
      <main id="main-content" className={explorer ? 'explorer-main' : undefined} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
