// Cloudflare can provide only the tip commit. Keep the checkout and refs
// untouched while retrieving the ancestors needed for sitemap lastmod.
import { execFileSync } from 'node:child_process';

if (process.env.WORKERS_CI === '1' || process.env.CF_PAGES === '1') {
  try {
    const git = (...args) =>
      execFileSync('git', args, {
        encoding: 'utf8',
        timeout: 45000,
        stdio: ['ignore', 'pipe', 'ignore'],
        env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
      }).trim();
    if (git('rev-parse', '--is-shallow-repository') === 'true') {
      const head = git('rev-parse', 'HEAD');
      git(
        'fetch',
        '--unshallow',
        '--no-tags',
        '--no-write-fetch-head',
        'origin',
        head,
      );
      console.log('Retrieved Git history for sitemap dates.');
    }
  } catch {
    console.warn('History unavailable. Omitting unknown sitemap dates.');
  }
}
