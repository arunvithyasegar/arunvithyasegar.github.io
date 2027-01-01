import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const verifier = resolve(process.cwd(), 'scripts/verify-agent-export.mjs');
const site = 'https://arunvithyasegar.in/';
const guide = new URL('agents/', site).href;

function runVerifier(sitemap: string) {
  const root = mkdtempSync(join(tmpdir(), 'verify-agent-export-'));
  try {
    mkdirSync(join(root, 'out', 'agents'), { recursive: true });
    mkdirSync(join(root, 'out', 'study'), { recursive: true });
    mkdirSync(join(root, 'out', 'post'), { recursive: true });
    const files = {
      'portfolio.json': JSON.stringify({
        schemaVersion: '1.0',
        canonicalUrl: site,
        name: 'Fixture Person',
        caseStudies: [{ url: `${site}study/`, outputAndLimits: 'Study' }],
        projects: [],
        writing: [{ url: `${site}post/` }],
      }),
      'study/index.html': `<link rel="canonical" href="${site}study/">`,
      'post/index.html': `<link rel="canonical" href="${site}post/">`,
      'agents/index.html': [
        'portfolio.json',
        'resume.json',
        'llms.txt',
        'llms-full.txt',
      ]
        .map((endpoint) => `<a href="/${endpoint}">${endpoint}</a>`)
        .join(''),
      'llms.txt': 'Fixture Person',
      'llms-full.txt': 'Study',
      'sitemap.xml': sitemap,
    };
    for (const [path, contents] of Object.entries(files)) {
      writeFileSync(join(root, 'out', path), contents);
    }
    const result = spawnSync(process.execPath, [verifier], {
      cwd: root,
      encoding: 'utf8',
    });
    return {
      status: result.status,
      output: `${result.stdout}${result.stderr}`,
    };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

describe('agent guide sitemap validation', () => {
  it('accepts the exact canonical guide location', () => {
    const result = runVerifier(
      `<urlset><url><loc>${guide}</loc></url></urlset>`,
    );
    expect(result.status).toBe(0);
  });

  it.each([
    `https://example.invalid/?redirect=${guide}`,
    `${guide}unexpected/`,
  ])('rejects a different location containing the guide URL', (url) => {
    const result = runVerifier(`<urlset><url><loc>${url}</loc></url></urlset>`);
    expect(result.status).not.toBe(0);
    expect(result.output).toContain('Missing exact agents guide URL');
  });
});
