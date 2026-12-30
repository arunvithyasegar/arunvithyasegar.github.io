import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const checker = resolve(process.cwd(), 'scripts/seo-check.js');
const roots: string[] = [];

function write(root: string, path: string, content: string) {
  const filename = join(root, path);
  mkdirSync(dirname(filename), { recursive: true });
  writeFileSync(filename, content);
}

function page(url: string, title: string, type: string) {
  return `<!doctype html>
<html lang="en-IN">
<head>
  <title>${title}</title>
  <meta name="description" content="${title} description">
  <link rel="canonical" href="${url}">
  <script type="application/ld+json">
    {"@context":"https://schema.org","@type":"${type}"}
  </script>
</head>
<body><h1>${title}</h1></body>
</html>`;
}

function fixture(site: string) {
  const root = mkdtempSync(join(tmpdir(), 'seo-check-'));
  roots.push(root);
  write(root, 'package.json', JSON.stringify({ homepage: site }));
  write(root, 'out/index.html', page(site, 'Home', 'WebSite'));
  write(
    root,
    'out/about/index.html',
    page(`${site}about/`, 'About', 'BreadcrumbList'),
  );
  write(
    root,
    'out/sitemap.xml',
    `<urlset><url><loc>${site}</loc></url><url><loc>${site}about/</loc></url></urlset>`,
  );
  return root;
}

function runChecker(root: string) {
  const result = spawnSync(process.execPath, [checker], {
    cwd: root,
    encoding: 'utf8',
  });
  return {
    status: result.status,
    output: `${result.stdout}${result.stderr}`,
  };
}

afterEach(() => {
  for (const root of roots.splice(0)) {
    rmSync(root, { recursive: true, force: true });
  }
});

describe('SEO export canonical URLs', () => {
  it.each(['https://example.com/', 'https://example.github.io/portfolio/'])(
    'accepts the configured site at %s',
    (site) => {
      const result = runChecker(fixture(site));
      expect(result.status).toBe(0);
      expect(result.output).toContain('SEO checks passed for 2 content pages');
    },
  );

  it('rejects a canonical missing the configured base path', () => {
    const root = fixture('https://example.github.io/portfolio/');
    write(
      root,
      'out/about/index.html',
      page('https://example.github.io/about/', 'About', 'BreadcrumbList'),
    );
    const result = runChecker(root);
    expect(result.status).toBe(1);
    expect(result.output).toContain('Incorrect canonical');
  });

  it('rejects a sitemap missing the configured base path', () => {
    const root = fixture('https://example.github.io/portfolio/');
    write(
      root,
      'out/sitemap.xml',
      '<urlset><url><loc>https://example.github.io/portfolio/</loc></url><url><loc>https://example.github.io/about/</loc></url></urlset>',
    );
    const result = runChecker(root);
    expect(result.status).toBe(1);
    expect(result.output).toContain('Missing from sitemap');
    expect(result.output).toContain('Missing from export');
  });

  it('ignores only genuine Google verification artifacts', () => {
    const root = fixture('https://example.com/');
    const filename = 'google0123456789abcdef.html';
    write(root, `out/${filename}`, `google-site-verification: ${filename}`);
    expect(runChecker(root).status).toBe(0);

    write(root, `out/${filename}`, '<p>Not an ownership proof</p>');
    const result = runChecker(root);
    expect(result.status).toBe(1);
    expect(result.output).toContain('Missing title');
  });
});
