import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';
import {
  attribute,
  canonicalValues,
  decodeHtml,
  metaValues,
  tags,
} from './lib/html.mjs';
import {
  exportLayout,
  readSiteConfig,
  toUrlPath,
  walkFiles,
} from './lib/site.mjs';

const config = readSiteConfig(process.cwd(), 'verify-live');
const outDir = resolve(process.cwd(), 'out');
const site = `${config.origin}${config.basePath}`;
const exportOnly = process.argv.includes('--export-only');
const pageMarkers = new Map([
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
const errorRoutes = new Set(['/404.html', '/404/', '/_not-found/']);
const sorted = (values) => [...values].sort();
const isNoindex = (html) =>
  metaValues(html, 'name', 'robots').some((value) =>
    value
      .toLowerCase()
      .split(',')
      .some((directive) => directive.trim() === 'noindex'),
  );
const titleOf = (html) =>
  decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
const idsOf = (html) =>
  new Set(
    tags(html)
      .map((tag) => attribute(tag, 'id'))
      .filter(Boolean),
  );
function refreshTarget(html, sourceUrl) {
  const refresh = metaValues(html, 'http-equiv', 'refresh');
  if (!refresh.length) return undefined;
  assert.equal(refresh.length, 1, `${sourceUrl}: multiple refresh tags`);
  const target = refresh[0].match(/^\s*0\s*;\s*url\s*=\s*(.+?)\s*$/i)?.[1];
  assert.ok(target, `${sourceUrl}: expected immediate redirect`);
  return new URL(target.replace(/^['"]|['"]$/g, ''), sourceUrl).href;
}

export function sitemapPaths(xml, layout) {
  const locations = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(
    (match) => decodeHtml(match[1].trim()),
  );
  assert.ok(locations.length, 'Sitemap contains no URLs');
  const paths = locations.map((location) => {
    const url = new URL(location);
    const route = layout.routeForPublicPath(url.pathname);
    assert.ok(
      url.origin === layout.origin &&
        route !== undefined &&
        (route.endsWith('/') || extname(route)) &&
        !url.search &&
        !url.hash &&
        url.href === location,
      `Invalid sitemap URL: ${location}`,
    );
    return route;
  });
  assert.equal(new Set(paths).size, paths.length, 'Duplicate sitemap URLs');
  return sorted(paths);
}

// Derive the expected routes from the actual validated artifact, independently
// of what the production server claims is deployed. Include legacy redirects
// and other noindex pages, but not the synthetic error pages or ownership file.
export function readExpectedExport(directory = outDir, siteConfig = config) {
  const layout = exportLayout({ outDir: directory, ...siteConfig });
  const pages = new Map();
  const aliases = new Map();
  for (const file of walkFiles(directory).filter((path) =>
    path.endsWith('.html'),
  )) {
    const filename = toUrlPath(relative(directory, file));
    const route = layout.routeForHtml(filename);
    const html = readFileSync(file, 'utf8');
    if (
      errorRoutes.has(route) ||
      (/^google[0-9a-f]{16}\.html$/.test(filename) &&
        html.trim() === `google-site-verification: ${filename}`)
    )
      continue;
    const sourceUrl = layout.siteUrlForRoute(route);
    const redirect = refreshTarget(html, sourceUrl);
    if (redirect) {
      assert.ok(isNoindex(html), `${route}: redirect must be noindex`);
      assert.deepEqual(canonicalValues(html), [redirect]);
      aliases.set(route, redirect);
    } else {
      pages.set(route, html);
    }
  }
  const indexed = sorted(
    [...pages].filter(([, html]) => !isNoindex(html)).map(([route]) => route),
  );
  assert.ok(indexed.length, 'No indexable pages in validated export');
  assert.deepEqual(
    sitemapPaths(readFileSync(join(directory, 'sitemap.xml'), 'utf8'), layout),
    indexed,
    'Export sitemap does not match indexable pages',
  );
  for (const [route, target] of aliases) {
    const url = new URL(target);
    const targetRoute = layout.routeForPublicPath(url.pathname);
    assert.ok(
      url.origin === layout.origin &&
        pages.has(targetRoute) &&
        !url.search &&
        !url.hash,
      `${route}: redirect does not target a page in export`,
    );
  }
  return { layout, pages, aliases, indexed };
}

async function request(path) {
  if (exportOnly) {
    const file = path.endsWith('/') ? `${path}index.html` : path;
    try {
      const body = await readFile(join(outDir, file));
      return new Response(body, {
        headers: {
          'content-type':
            path.endsWith('/') || path.endsWith('.html')
              ? 'text/html'
              : 'application/octet-stream',
        },
      });
    } catch (error) {
      if (error.code === 'ENOENT')
        return new Response(await readFile(join(outDir, '404.html')), {
          status: 404,
          headers: { 'content-type': 'text/html' },
        });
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

function assertStatus(response, path, expectedStatus) {
  const diagnostics = ['server', 'content-type', 'cf-ray', 'cf-mitigated']
    .map((name) => [name, response.headers.get(name)])
    .filter(([, value]) => value)
    .map(([name, value]) => `${name}=${value}`)
    .join(', ');
  assert.equal(
    response.status,
    expectedStatus,
    `${path}: HTTP ${response.status}; expected HTTP ${expectedStatus}; final URL=${response.url || 'local export'}; ${diagnostics}`,
  );
}

export function assertSuccessfulResponse(response, path) {
  assertStatus(response, path, 200);
}

function finalRoute(response, path, layout) {
  if (!response.url) return path; // Offline export and injected test responses.
  const url = new URL(response.url);
  assert.equal(
    url.origin,
    layout.origin,
    `${path}: redirected outside the canonical origin`,
  );
  return layout.routeForPublicPath(url.pathname);
}

// Normalize links using the same public-path/base-path model as verify-export.
// Retain local page, fragment and file targets; external services are out of scope.
function pageLinks(html, source, expected) {
  const { layout, pages, aliases } = expected;
  const links = new Set();
  for (const tag of tags(html, 'a')) {
    const href = attribute(tag, 'href');
    if (!href) continue;
    const url = new URL(href, layout.siteUrlForRoute(source));
    if (
      url.origin !== layout.origin ||
      !['http:', 'https:'].includes(url.protocol)
    )
      continue;
    const path = layout.routeForPublicPath(url.pathname);
    assert.ok(
      path !== undefined,
      `${source}: link outside site base path: ${href}`,
    );
    const route = pages.has(path) || aliases.has(path) ? path : `${path}/`;
    if (pages.has(route) || aliases.has(route)) {
      const target = aliases.has(route)
        ? layout.routeForPublicPath(new URL(aliases.get(route)).pathname)
        : route;
      links.add(`${target}${url.hash}`);
    } else {
      assert.ok(
        layout.exportFileFor(url.pathname),
        `${source}: internal link not present in validated export: ${href}`,
      );
      links.add(path);
    }
  }
  return links;
}

export async function checkLive(
  expected,
  fetchPath = request,
  log = console.log,
) {
  const { layout, pages, aliases, indexed } = expected;
  const livePages = new Map();
  for (const [path, expectedHtml] of pages) {
    const response = await fetchPath(path);
    assertSuccessfulResponse(response, path);
    assert.equal(
      finalRoute(response, path, layout),
      path,
      `${path}: incorrect final route`,
    );
    assert.match(response.headers.get('content-type') || '', /text\/html/i);
    const html = await response.text();
    assert.deepEqual(
      canonicalValues(html),
      canonicalValues(expectedHtml),
      `${path}: canonical mismatch`,
    );
    assert.equal(
      isNoindex(html),
      isNoindex(expectedHtml),
      `${path}: robots directive mismatch`,
    );
    assert.equal(
      titleOf(html),
      titleOf(expectedHtml),
      `${path}: title mismatch`,
    );
    if (pageMarkers.has(path))
      assert.ok(
        html.includes(pageMarkers.get(path)),
        `${path}: expected content missing`,
      );
    if (expectedHtml.includes('Skip to content'))
      assert.ok(html.includes('Skip to content'), `${path}: skip link missing`);
    livePages.set(path, {
      ids: idsOf(html),
      links: pageLinks(html, path, expected),
    });
    const liveLinks = livePages.get(path).links;
    for (const target of pageLinks(expectedHtml, path, expected)) {
      assert.ok(
        liveLinks.has(target),
        `${path}: missing navigation link ${target}`,
      );
    }
    log(`PASS ${path}`);
  }
  const files = new Set(downloads.map((name) => `/downloads/${name}`));
  for (const [path, { links }] of livePages) {
    for (const target of links) {
      const [route, fragment] = target.split('#');
      if (!livePages.has(route)) {
        files.add(route);
        continue;
      }
      if (!fragment || fragment.startsWith(':~:text=')) continue;
      assert.ok(
        livePages.get(route)?.ids.has(decodeURIComponent(fragment)),
        `${path}: broken live fragment ${target}`,
      );
    }
  }
  for (const [path, target] of aliases) {
    const response = await fetchPath(path);
    assertSuccessfulResponse(response, path);
    const final = finalRoute(response, path, layout);
    const canonicalRoute = layout.routeForPublicPath(new URL(target).pathname);
    assert.match(response.headers.get('content-type') || '', /text\/html/i);
    const html = await response.text();
    if (final === canonicalRoute) {
      // Some hosts implement the legacy route with an HTTP redirect instead of
      // delivering the noindex meta-refresh document.
      assert.deepEqual(canonicalValues(html), [target]);
      assert.equal(titleOf(html), titleOf(pages.get(canonicalRoute)));
    } else {
      assert.ok(
        aliases.get(final) === target,
        `${path}: redirected to unexpected route ${final}`,
      );
      assert.equal(
        refreshTarget(html, layout.siteUrlForRoute(final)),
        target,
        `${path}: legacy redirect mismatch`,
      );
      assert.deepEqual(canonicalValues(html), [target]);
      assert.ok(isNoindex(html), `${path}: redirect must remain noindex`);
    }
    log(`PASS legacy redirect ${path}`);
  }
  files.delete('/sitemap.xml'); // Checked separately against the full inventory.
  for (const path of sorted(files)) {
    const response = await fetchPath(path);
    assertSuccessfulResponse(response, path);
    assert.equal(
      finalRoute(response, path, layout),
      path,
      `${path}: unexpected file redirect`,
    );
    assert.doesNotMatch(
      response.headers.get('content-type') || '',
      /text\/html/i,
      `${path}: HTML fallback for a file`,
    );
    const body = Buffer.from(await response.arrayBuffer());
    const prefix = body.toString('utf8', 0, Math.min(body.length, 256));
    assert.ok(
      body.length && !/^\s*<(?:!doctype html|html)\b/i.test(prefix),
      `${path}: unexpected file contents`,
    );
    if (path.endsWith('.pdf'))
      assert.ok(
        prefix.startsWith('%PDF-'),
        `${path}: unexpected file contents`,
      );
    if (path.endsWith('.csv'))
      assert.match(
        prefix,
        /^(?:metric|slide|decision_question|customer_segment),/,
        `${path}: unexpected file contents`,
      );
    if (path.endsWith('.json')) JSON.parse(body.toString('utf8'));
    if (path.endsWith('.webp'))
      assert.ok(
        body.subarray(0, 4).equals(Buffer.from('RIFF')) &&
          body.subarray(8, 12).equals(Buffer.from('WEBP')),
        `${path}: unexpected file contents`,
      );
    if (path === '/feed.xml')
      assert.match(
        body.toString('utf8'),
        /<rss\b/i,
        `${path}: expected RSS feed`,
      );
    log(`PASS ${path}`);
  }
  const sitemap = await fetchPath('/sitemap.xml');
  assertSuccessfulResponse(sitemap, '/sitemap.xml');
  assert.equal(finalRoute(sitemap, '/sitemap.xml', layout), '/sitemap.xml');
  assert.deepEqual(
    sitemapPaths(await sitemap.text(), layout),
    indexed,
    'Live sitemap does not match validated export',
  );
  const missing = '/__deployment-check-missing-page__/';
  const notFound = await fetchPath(missing);
  assertStatus(notFound, missing, 404);
  assert.equal(
    finalRoute(notFound, missing, layout),
    missing,
    `${missing}: unexpected redirect`,
  );
  assert.ok(
    (await notFound.text()).includes('Page not found'),
    `${missing}: custom 404 missing`,
  );
  log(
    `PASS ${pages.size} pages, ${aliases.size} legacy redirects, internal navigation, ${files.size + 1} file routes, complete sitemap and real 404`,
  );
}

async function main() {
  const expected = readExpectedExport();
  const attempts = exportOnly ? 1 : 6;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await checkLive(expected);
      console.log(
        `verify-live: ${site} passed ${exportOnly ? 'offline export' : 'live'} checks`,
      );
      return;
    } catch (error) {
      console.error(`Attempt ${attempt}/${attempts}: ${error.message}`);
      // A deliberate edge challenge is not a failed route or a transient CDN
      // delay. Report the blocker and fail closed; never bypass or call it green.
      if (
        error.message.includes('cf-mitigated=challenge') ||
        attempt === attempts
      ) {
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
