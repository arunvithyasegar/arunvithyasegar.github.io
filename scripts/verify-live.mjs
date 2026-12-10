import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import { canonicalValues } from './lib/html.mjs';
import { readSiteConfig } from './lib/site.mjs';

const { origin, basePath } = readSiteConfig(process.cwd(), 'verify-live');
const site = `${origin}${basePath}`;
const exportOnly = process.argv.includes('--export-only');
const pages = new Map([
  ['/', 'id="home-headline"'],
  ['/services/', 'id="capabilities"'],
  ['/case-studies/', 'Public project examples'],
  ['/hire/', 'Download resume (PDF)'],
  ['/projects/', 'id="work-contact-title"'],
  ['/writing/', 'Writing'],
  ['/contact/', 'portfolio-contact'],
]);
const downloads = [
  'arun-vithyasegar-resume.pdf',
  'kpi-reporting-template.csv',
  'investor-evidence-template.csv',
  'investment-review-template.csv',
  'retention-review-template.csv',
];

async function request(path) {
  if (exportOnly) {
    const file = path.endsWith('/') ? `${path}index.html` : path;
    try {
      const body = await readFile(join(process.cwd(), 'out', file));
      return new Response(body, {
        headers: {
          'content-type': path.endsWith('/')
            ? 'text/html'
            : 'application/octet-stream',
        },
      });
    } catch (error) {
      if (error.code === 'ENOENT') return new Response('', { status: 404 });
      throw error;
    }
  }
  const url = new URL(`${site}${path}`);
  // Avoid a stale CDN response while checking a just-completed deployment.
  url.searchParams.set('deployment-check', process.env.GITHUB_SHA || 'manual');
  return fetch(url, {
    signal: AbortSignal.timeout(20000),
    headers: { 'Cache-Control': 'no-cache' },
  });
}

export function assertSuccessfulResponse(response, path) {
  const diagnostics = ['server', 'content-type', 'cf-ray', 'cf-mitigated']
    .map((name) => [name, response.headers.get(name)])
    .filter(([, value]) => value)
    .map(([name, value]) => `${name}=${value}`)
    .join(', ');
  assert.equal(
    response.status,
    200,
    `${path}: HTTP ${response.status}; final URL=${response.url || 'local export'}; ${diagnostics}`,
  );
}

export async function checkLive(fetchPath = request, log = console.log) {
  for (const [path, expected] of pages) {
    const response = await fetchPath(path);
    assertSuccessfulResponse(response, path);
    assert.match(response.headers.get('content-type') || '', /text\/html/i);
    const html = await response.text();
    assert.ok(html.includes(expected), `${path}: expected content missing`);
    assert.ok(html.includes('Skip to content'), `${path}: skip link missing`);
    assert.deepEqual(canonicalValues(html), [`${site}${path}`]);
    log(`PASS ${path}`);
  }
  for (const name of downloads) {
    const response = await fetchPath(`/downloads/${name}`);
    assertSuccessfulResponse(response, name);
    const body = await response.text();
    assert.ok(
      name.endsWith('.pdf')
        ? body.startsWith('%PDF-')
        : body.startsWith('metric,') ||
            body.startsWith('slide,') ||
            body.startsWith('decision_question,') ||
            body.startsWith('customer_segment,'),
      `${name}: unexpected file contents`,
    );
    log(`PASS /downloads/${name}`);
  }
  const sitemap = await fetchPath('/sitemap.xml');
  assertSuccessfulResponse(sitemap, '/sitemap.xml');
  const xml = await sitemap.text();
  for (const path of [
    '/hire/',
    '/case-studies/',
    '/projects/news-sentiment/',
  ]) {
    assert.ok(xml.includes(`${site}${path}`), `Sitemap is missing ${path}`);
  }
  assert.equal(
    (await fetchPath('/__deployment-check-missing-page__/')).status,
    404,
  );
  log('PASS sitemap and missing-page status');
}

async function main() {
  const attempts = exportOnly ? 1 : 6;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await checkLive();
      console.log(
        `verify-live: ${site} passed ${exportOnly ? 'offline export' : 'live'} checks`,
      );
      return;
    } catch (error) {
      console.error(`Attempt ${attempt}/${attempts}: ${error.message}`);
      if (attempt === attempts) {
        process.exitCode = 1;
        return;
      }
      await setTimeout(10000);
    }
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await main();
}
