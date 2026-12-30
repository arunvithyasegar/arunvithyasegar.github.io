import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';

const script = resolve(process.cwd(), 'scripts/prepare-history.mjs');
const roots: string[] = [];

function git(cwd: string, ...args: string[]) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function commit(cwd: string, file: string) {
  writeFileSync(join(cwd, file), file);
  git(cwd, 'add', file);
  git(cwd, '-c', 'commit.gpgsign=false', 'commit', '-m', file);
  return git(cwd, 'rev-parse', 'HEAD');
}

function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'prepare-history-'));
  roots.push(root);
  const origin = join(root, 'origin');
  git(root, 'init', '--initial-branch=main', origin);
  git(origin, 'config', 'user.name', 'Fixture');
  git(origin, 'config', 'user.email', 'fixture@example.com');
  const first = commit(origin, 'first.txt');
  const head = commit(origin, 'second.txt');
  const cwd = join(root, 'checkout');
  git(
    root,
    'clone',
    '--depth=1',
    '--no-tags',
    pathToFileURL(origin).href,
    cwd,
  );
  // Simulate the remote advancing after the build selected its commit.
  commit(origin, 'newer.txt');
  return { root, cwd, first, head };
}

function runScript(cwd: string, provider?: string) {
  const env = { ...process.env };
  delete env.WORKERS_CI;
  delete env.CF_PAGES;
  if (provider) env[provider] = '1';
  const result = spawnSync(process.execPath, [script], {
    cwd,
    env,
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

describe('prepare Git history for sitemap dates', () => {
  it.each(['WORKERS_CI', 'CF_PAGES'])(
    'recovers ancestors without moving the checked-out commit on %s',
    (provider) => {
      const { cwd, first, head } = fixture();
      const refs = git(cwd, 'show-ref');
      expect(git(cwd, 'rev-parse', '--is-shallow-repository')).toBe('true');

      const result = runScript(cwd, provider);
      expect(result.status).toBe(0);
      expect(result.output).toContain('Retrieved Git history');
      expect(git(cwd, 'rev-parse', '--is-shallow-repository')).toBe('false');
      expect(git(cwd, 'rev-parse', 'HEAD')).toBe(head);
      expect(git(cwd, 'show-ref')).toBe(refs);
      expect(git(cwd, 'log', '-1', '--format=%H', '--', 'first.txt')).toBe(
        first,
      );
    },
  );

  it('does not fetch during an ordinary local build', () => {
    const { cwd } = fixture();
    expect(runScript(cwd).status).toBe(0);
    expect(git(cwd, 'rev-parse', '--is-shallow-repository')).toBe('true');
  });

  it('preserves the documented fallback when history cannot be fetched', () => {
    const { root, cwd, head } = fixture();
    git(
      cwd,
      'remote',
      'set-url',
      'origin',
      pathToFileURL(join(root, 'unavailable')).href,
    );
    const result = runScript(cwd, 'WORKERS_CI');
    expect(result.status).toBe(0);
    expect(result.output).toContain('History unavailable');
    expect(git(cwd, 'rev-parse', '--is-shallow-repository')).toBe('true');
    expect(git(cwd, 'rev-parse', 'HEAD')).toBe(head);
  });
});
