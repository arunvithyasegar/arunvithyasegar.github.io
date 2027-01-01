// Run after npm run build. jsdom parses the export without executing scripts.
import { readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import {
  exportLayout,
  readSiteConfig,
  toUrlPath,
  walkFiles,
} from './lib/site.mjs';

const ROOT = process.cwd();
const OUT = resolve(ROOT, 'out');
const { routeForHtml, siteUrlForRoute } = exportLayout({
  outDir: OUT,
  ...readSiteConfig(ROOT, 'seo-check'),
});
const urls = new Set();
const titles = new Set();
const descriptions = new Set();
let failed = false;
function fail(file, message) {
  failed = true;
  console.error(file, message);
}
for (const entry of walkFiles(OUT)) {
  const file = toUrlPath(relative(OUT, entry));
  if (!file.endsWith('.html')) continue;
  const html = readFileSync(entry, 'utf8');
  // Only genuine root-level Google verification artifacts are not pages.
  if (
    /^google[0-9a-f]{16}\.html$/.test(file) &&
    html.trim() === `google-site-verification: ${file}`
  )
    continue;
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const errorPage = [
    '404.html',
    '404/index.html',
    '_not-found/index.html',
  ].includes(file);
  const redirect =
    doc.querySelector('meta[http-equiv="refresh"]') &&
    doc.querySelector('meta[name="robots"]')?.content.includes('noindex');
  if (!doc.title.trim()) fail(file, 'Missing title');
  const canonical = doc
    .querySelector('link[rel="canonical"]')
    ?.getAttribute('href');
  if (!errorPage && !canonical) fail(file, 'Missing canonical');
  if (!redirect) {
    if (!doc.querySelector('meta[name="description"]')?.content.trim())
      fail(file, 'Missing description');
    const headings = doc.querySelectorAll('h1');
    if (headings.length !== 1 || !headings[0].textContent.trim())
      fail(file, 'Expected one nonempty H1');
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
    if (!scripts.length) fail(file, 'Missing JSON-LD');
    const types = new Set();
    for (const script of scripts) {
      try {
        const data = JSON.parse(script.textContent);
        const nodes = data['@graph'] ?? [data];
        for (const node of nodes) types.add(node['@type']);
        if (
          !data['@context'] ||
          !nodes.length ||
          !nodes.every((node) => node['@type'])
        )
          fail(file, 'Expected JSON-LD context and typed nodes');
      } catch {
        fail(file, 'Invalid JSON-LD');
      }
    }
    if (!errorPage) {
      const expected = siteUrlForRoute(routeForHtml(file));
      if (canonical !== expected) fail(file, 'Incorrect canonical');
      const description = doc
        .querySelector('meta[name="description"]')
        ?.content.trim();
      if (titles.has(doc.title)) fail(file, 'Duplicate page title');
      if (descriptions.has(description)) fail(file, 'Duplicate description');
      titles.add(doc.title);
      descriptions.add(description);
      if (doc.documentElement.lang !== 'en-IN') fail(file, 'Expected en-IN');
      if (file !== 'index.html' && !types.has('BreadcrumbList'))
        fail(file, 'Missing breadcrumb markup');
      if (
        /^case-studies\/[^/]+\/index.html$/.test(file) &&
        !types.has('Article')
      )
        fail(file, 'Missing case article');
      if (
        /^writing\/[^/]+\/index.html$/.test(file) &&
        !types.has('BlogPosting')
      )
        fail(file, 'Missing note markup');
      urls.add(expected);
    }
  }
  dom.window.close();
}
const sitemap = readFileSync(resolve(OUT, 'sitemap.xml'), 'utf8');
const locations = new Set(
  Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]),
);
if (!urls.size) fail('out', 'Empty export');
for (const url of urls)
  if (!locations.has(url)) fail(url, 'Missing from sitemap');
for (const url of locations)
  if (!urls.has(url)) fail(url, 'Missing from export');
if (failed) process.exitCode = 1;
else console.log('SEO checks passed for', urls.size, 'content pages');
