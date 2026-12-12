import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_META } from '../data/content';
import { buildHomeJsonLd, getSeoForPath } from '../data/seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(pathname);
    const canonicalPath = seo.path === '/404' ? pathname : seo.path;
    const canonicalUrl = `${SITE_META.baseUrl}${canonicalPath === '/' ? '/' : canonicalPath}`;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingJsonLd = document.getElementById('portfolio-jsonld');
    if (pathname === '/') {
      const script = existingJsonLd ?? document.createElement('script');
      script.id = 'portfolio-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(buildHomeJsonLd());
      if (!existingJsonLd) document.head.appendChild(script);
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }
  }, [pathname]);

  return null;
}
