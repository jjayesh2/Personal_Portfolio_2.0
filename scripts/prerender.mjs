import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = pathToFileURL(path.resolve('dist/server/entry-server.js')).href;

function escapeAttr(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function run() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const { render, PRERENDER_ROUTES } = await import(serverEntryPath);

  for (const route of PRERENDER_ROUTES) {
    const { html, seo, jsonLd } = render(route);

    const escapedTitle = escapeAttr(seo.title);
    const escapedDesc = escapeAttr(seo.description);
    const escapedCanonical = escapeAttr(seo.canonicalUrl);

    let pageHtml = template
      .replace('<!--APP_HTML-->', html)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapedDesc}" />`,
      )
      .replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${escapedCanonical}" />`,
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapedTitle}" />`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapedDesc}" />`,
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${escapedCanonical}" />`,
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${escapedTitle}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${escapedDesc}" />`,
      );

    const jsonLdTag = jsonLd
      ? `<script id="portfolio-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
      : '';
    pageHtml = pageHtml.replace('<!--JSONLD_PLACEHOLDER-->', jsonLdTag);

    let outFile;
    if (route === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const routeDir = path.join(distDir, route.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      outFile = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(outFile, pageHtml, 'utf-8');
    console.log(`Pre-rendered ${route} -> ${path.relative(process.cwd(), outFile)}`);
  }

  fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
