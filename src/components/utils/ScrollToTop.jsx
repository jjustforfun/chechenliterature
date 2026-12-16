import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  const initialPathname = useRef(pathname);

  useLayoutEffect(() => {
    const workRoute = /^\/(poem|song|prose)\/[^/]+\/?$/.test(pathname);
    const canonical = document.querySelector('link[rel="canonical"]');
    const fallbackMatches =
      canonical && new URL(canonical.href).pathname === pathname.replace(/(.)\/$/, '$1');
    if (!workRoute || !fallbackMatches || pathname !== initialPathname.current) {
      document.getElementById('static-content')?.remove();
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
