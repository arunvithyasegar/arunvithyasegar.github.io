import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { exportLayout } from '../lib/site.mjs';
import {
  assertSuccessfulResponse,
  checkLive,
  readExpectedExport,
  sitemapPaths,
} from '../verify-live.mjs';

const site = 'https://arunvithyasegar.in';
const content = new Map([
  [
    '/',
    '<h1 id="home-headline">Home</h1><a href="/startup-ecosystem/founder-resources/#product">Library</a>',
  ],
  ['/services/', '<section id="capabilities">Expertise</section>'],
  ['/case-studies/', '<h2>Public project examples</h2>'],
  ['/hire/', '<a>Download resume (PDF)</a>'],
  ['/projects/', '<h2 id="work-contact-title">Continue the conversation</h2>'],
  ['/writing/', '<h1>Writing</h1>'],
  ['/contact/', '<section class="portfolio-contact">Contact</section>'],
  [
    '/startup-ecosystem/founder-resources/',
    '<section id="product">Product</section>',
  ],
]);
const page = (route: string, body: string) =>
  `<html><head><title>${route}</title><link rel="canonical" href="${site}${route}"></head><body><a>Skip to content</a>${body}</body></html>`;
const pages = new Map(
  [...content].map(([route, body]) => [route, page(route, body)]),
);
const aliases = new Map([['/home.html', `${site}/`]]);
const indexed = [...pages.keys()].sort();
const layout = exportLayout({ outDir: '', origin: site, basePath: '' });
const expected = { layout, pages, aliases, indexed };
const sitemap = (routes: string[]) =>
  `<urlset>${routes.map((route) => `<url><loc>${site}${route}</loc></url>`).join('')}</urlset>`;
const html = (body: string, status = 200) =>
  new Response(body, { status, headers: { 'content-type': 'text/html' } });
const alias = `<link rel="canonical" href="${site}/"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=/">`;

function fixture(path: string): Promise<Response> {
  if (path.endsWith('.pdf')) return Promise.resolve(new Response('%PDF-1.7'));
  if (path.endsWith('.csv'))
    return Promise.resolve(new Response('metric,value'));
  if (path === '/sitemap.xml')
    return Promise.resolve(new Response(sitemap(indexed)));
  if (path === '/home.html') return Promise.resolve(html(alias));
  const body = pages.get(path);
  return Promise.resolve(body ? html(body) : html('Page not found', 404));
}
const check = (fetcher = fixture) => checkLive(expected, fetcher, () => {});

function responseAt(body: string, url: string) {
  const response = html(body);
  Object.defineProperty(response, 'url', { value: url });
  return response;
}

describe('production smoke checks', () => {
  it('accepts all exported pages, deep links, downloads, canonicals, sitemap, legacy redirects and real 404s', async () => {
    await expect(check()).resolves.toBeUndefined();
  });

  it('rejects a broken nested page not in the old hard-coded list', async () => {
    await expect(
      check((path) =>
        path === '/startup-ecosystem/founder-resources/'
          ? Promise.resolve(html('Page not found', 404))
          : fixture(path),
      ),
    ).rejects.toThrow('HTTP 404');
  });

  it('rejects a live route redirect even with the correct canonical', async () => {
    const route = '/startup-ecosystem/founder-resources/';
    await expect(
      check((path) =>
        path === route
          ? Promise.resolve(responseAt(pages.get(route) ?? '', `${site}/`))
          : fixture(path),
      ),
    ).rejects.toThrow('incorrect final route');
  });

  it('rejects a missing navigation link', async () => {
    await expect(
      check((path) =>
        path === '/'
          ? Promise.resolve(html(page('/', '<h1 id="home-headline">Home</h1>')))
          : fixture(path),
      ),
    ).rejects.toThrow('missing navigation link');
  });

  it('rejects a broken fragment on a live target', async () => {
    const route = '/startup-ecosystem/founder-resources/';
    await expect(
      check((path) =>
        path === route
          ? Promise.resolve(
              html(page(route, '<section id="wrong">Product</section>')),
            )
          : fixture(path),
      ),
    ).rejects.toThrow('broken live fragment');
  });

  it('rejects a missing sitemap route', async () => {
    await expect(
      check((path) =>
        path === '/sitemap.xml'
          ? Promise.resolve(new Response(sitemap(indexed.slice(1))))
          : fixture(path),
      ),
    ).rejects.toThrow('Live sitemap does not match');
  });

  it('rejects duplicate and off-site sitemap locations', () => {
    expect(() => sitemapPaths(sitemap(['/', '/']), layout)).toThrow(
      'Duplicate sitemap URLs',
    );
    expect(() =>
      sitemapPaths(
        '<urlset><loc>https://wrong.example/</loc></urlset>',
        layout,
      ),
    ).toThrow('Invalid sitemap URL');
  });

  it('resolves sitemap paths under a repository base path without accepting sibling paths', () => {
    const fork = exportLayout({
      outDir: '',
      origin: site,
      basePath: '/portfolio',
    });
    expect(
      sitemapPaths(sitemap(['/portfolio/', '/portfolio/writing/']), fork),
    ).toEqual(['/', '/writing/']);
    expect(() => sitemapPaths(sitemap(['/writing/']), fork)).toThrow(
      'Invalid sitemap URL',
    );
  });

  it('rejects a wrong legacy redirect, accepts an equivalent HTTP redirect', async () => {
    await expect(
      check((path) =>
        path === '/home.html'
          ? Promise.resolve(html(alias.replace('url=/', 'url=/contact/')))
          : fixture(path),
      ),
    ).rejects.toThrow('legacy redirect mismatch');
    await expect(
      check((path) =>
        path === '/home.html'
          ? Promise.resolve(responseAt(pages.get('/') ?? '', `${site}/`))
          : fixture(path),
      ),
    ).resolves.toBeUndefined();
  });

  it('rejects an HTML fallback returned in place of a downloadable PDF', async () => {
    await expect(
      check((path) =>
        path.endsWith('.pdf')
          ? Promise.resolve(new Response('<html>Home</html>'))
          : fixture(path),
      ),
    ).rejects.toThrow('unexpected file contents');
  });

  it('rejects a soft 404 instead of accepting a successful home fallback', async () => {
    await expect(
      check((path) =>
        path.includes('__deployment-check-missing-page__')
          ? Promise.resolve(new Response('Home'))
          : fixture(path),
      ),
    ).rejects.toThrow('expected HTTP 404');
  });

  it('reports selected response headers without logging cookies or response bodies', () => {
    const response = new Response('private body', {
      status: 403,
      headers: {
        server: 'example-edge',
        'cf-ray': 'example-ray',
        'cf-mitigated': 'challenge',
        'set-cookie': 'private-cookie',
      },
    });
    expect(() => assertSuccessfulResponse(response, '/')).toThrow(
      /HTTP 403;.*server=example-edge.*cf-ray=example-ray.*cf-mitigated=challenge/,
    );
    try {
      assertSuccessfulResponse(response, '/');
    } catch (error) {
      expect(String(error)).not.toMatch(/private-cookie|private body/);
    }
  });
});

describe('validated export inventory', () => {
  it('discovers all actual pages and noindex aliases independently of sitemap', () => {
    const root = mkdtempSync(join(tmpdir(), 'route-inventory-'));
    try {
      const write = (path: string, body: string) => {
        const filename = join(root, path);
        mkdirSync(dirname(filename), { recursive: true });
        writeFileSync(filename, body);
      };
      write('index.html', pages.get('/') ?? '');
      write(
        'startup-ecosystem/founder-resources/index.html',
        pages.get('/startup-ecosystem/founder-resources/') ?? '',
      );
      write('home.html', alias);
      write('404.html', '<meta name="robots" content="noindex">');
      write('sitemap.xml', sitemap(['/']));
      expect(() =>
        readExpectedExport(root, { origin: site, basePath: '' }),
      ).toThrow('Export sitemap does not match');
      write(
        'sitemap.xml',
        sitemap(['/', '/startup-ecosystem/founder-resources/']),
      );
      const inventory = readExpectedExport(root, {
        origin: site,
        basePath: '',
      });
      expect(inventory.indexed).toEqual([
        '/',
        '/startup-ecosystem/founder-resources/',
      ]);
      expect(inventory.aliases).toEqual(aliases);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
