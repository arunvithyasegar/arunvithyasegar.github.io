import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decodeHtml } from './lib/html.mjs';

const read = (path) => readFileSync(`out/${path}`, 'utf8');
const data = JSON.parse(read('portfolio.json'));
assert.equal(data.schemaVersion, '1.0');
assert.equal(data.canonicalUrl, 'https://arunvithyasegar.in/');
assert.ok(data.caseStudies.length > 0 && data.writing.length > 0);
for (const item of [...data.caseStudies, ...data.projects, ...data.writing]) {
  const path = new URL(item.url).pathname;
  assert.ok(
    read(`${path.slice(1)}index.html`).includes(item.url),
    `Missing canonical URL: ${path}`,
  );
}
for (const endpoint of [
  'portfolio.json',
  'resume.json',
  'llms.txt',
  'llms-full.txt',
])
  assert.ok(
    read('agents/index.html').includes(`href="/${endpoint}"`),
    `Missing guide link: ${endpoint}`,
  );
assert.ok(read('llms.txt').includes(data.name));
for (const study of data.caseStudies)
  assert.ok(read('llms-full.txt').includes(study.outputAndLimits));
const agentLocation = new URL('agents/', data.canonicalUrl).href;
const sitemapLocations = [
  ...read('sitemap.xml').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi),
].map((match) => decodeHtml(match[1]));
assert.ok(
  sitemapLocations.includes(agentLocation),
  'Missing exact agents guide URL in sitemap.xml',
);
console.log(
  'verify-agent-export: guide, canonical pages, JSON and Markdown sources OK',
);

for (const item of data.professionalWork ?? []) {
  const source = new URL(item.url);
  const html = read(`${source.pathname.slice(1)}index.html`);
  assert.ok(
    html.includes(`id="${source.hash.slice(1)}"`),
    `Missing professional-work anchor: ${item.url}`,
  );
  assert.ok(read('llms-full.txt').includes(item.outcomeAndLimits));
}
