import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SiteBackdrop from './SiteBackdrop.jsx';
import { startReveal } from '../lib/reveal.js';

export default function Layout() {
  const { pathname, hash, key } = useLocation();

  // Scroll to top on route change, or to the #anchor if there is one.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  // Fade-and-rise for [data-reveal] content as it scrolls into view.
  useEffect(() => startReveal(document.getElementById('main')), []);

  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <SiteBackdrop />
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
