import { describe, expect, it } from 'vitest';
import { assertSuccessfulResponse, checkLive } from '../verify-live.mjs';

const site = 'https://arunvithyasegar.in';
const content = new Map([
  ['/', '<h1 id="home-headline">Home</h1>'],
  ['/services/', '<section id="capabilities">Expertise</section>'],
  ['/case-studies/', '<h2>Public project examples</h2>'],
  ['/hire/', '<a>Download resume (PDF)</a>'],
  ['/projects/', '<h2 id="work-contact-title">Continue the conversation</h2>'],
  ['/writing/', '<h1>Writing</h1>'],
  ['/contact/', '<section class="portfolio-contact">Contact</section>'],
]);

function fixture(path: string): Promise<Response> {
  if (path.endsWith('.pdf')) return Promise.resolve(new Response('%PDF-1.7'));
  if (path.endsWith('.csv'))
    return Promise.resolve(new Response('metric,value'));
  if (path === '/sitemap.xml') {
    return Promise.resolve(
      new Response(
        `<urlset>${['/hire/', '/case-studies/', '/projects/news-sentiment/'].map((route) => `<loc>${site}${route}</loc>`).join('')}</urlset>`,
      ),
    );
  }
  const body = content.get(path);
  return Promise.resolve(
    body
      ? new Response(
          `<html><head><link rel="canonical" href="${site}${path}"></head><body><a>Skip to content</a>${body}</body></html>`,
          { headers: { 'content-type': 'text/html' } },
        )
      : new Response('Not found', { status: 404 }),
  );
}

describe('production smoke checks', () => {
  it('accepts current page markers, downloads, canonicals, sitemap and real 404s', async () => {
    await expect(checkLive(fixture, () => {})).resolves.toBeUndefined();
  });

  it('rejects an HTML fallback returned in place of a downloadable PDF', async () => {
    await expect(
      checkLive(
        (path: string) =>
          path.endsWith('.pdf')
            ? Promise.resolve(new Response('<html>Home</html>'))
            : fixture(path),
        () => {},
      ),
    ).rejects.toThrow('unexpected file contents');
  });

  it('rejects a soft 404 instead of accepting a successful home fallback', async () => {
    await expect(
      checkLive(
        (path: string) =>
          path.includes('__deployment-check-missing-page__')
            ? Promise.resolve(new Response('Home'))
            : fixture(path),
        () => {},
      ),
    ).rejects.toThrow();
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
