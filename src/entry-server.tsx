import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { buildHomeJsonLd, getSeoForPath, ROUTE_SEO } from './data/seo';
import { SITE_META } from './data/content';

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );

  const seo = getSeoForPath(url);
  const canonicalPath = seo.path === '/404' ? url : seo.path;
  const canonicalUrl = `${SITE_META.baseUrl}${canonicalPath === '/' ? '/' : canonicalPath}`;
  const jsonLd = url === '/' ? buildHomeJsonLd() : null;

  return {
    html,
    seo: {
      ...seo,
      canonicalUrl,
      ogImageUrl: `${SITE_META.baseUrl}${SITE_META.ogImage}`,
    },
    jsonLd,
  };
}

export const PRERENDER_ROUTES = [...Object.keys(ROUTE_SEO), '/404'];
