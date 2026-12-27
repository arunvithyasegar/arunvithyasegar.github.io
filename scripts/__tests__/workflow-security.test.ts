import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseFrontmatter } from '../../src/lib/frontmatter.mjs';

interface Step {
  id?: string;
  if?: string;
  uses?: string;
  run?: string;
  with?: Record<string, unknown>;
}

interface Job {
  permissions?: Record<string, string> | string;
  env?: Record<string, string>;
  steps?: Step[];
}

interface Workflow {
  permissions?: Record<string, string> | string;
  env?: Record<string, string>;
  jobs: Record<string, Job>;
}

const directory = join(process.cwd(), '.github/workflows');
const workflows = readdirSync(directory)
  .filter((name) => /\.ya?ml$/.test(name))
  .map((name) => {
    const yaml = readFileSync(join(directory, name), 'utf8');
    // Reuse the YAML parser already used for post frontmatter.
    const workflow = parseFrontmatter(`---\n${yaml}\n---`).data as Workflow;
    return { name, workflow };
  });

const stepsOf = (workflow: Workflow) =>
  Object.values(workflow.jobs).flatMap((job) => job.steps ?? []);

describe.each(workflows)('$name credential boundaries', ({ workflow }) => {
  it('pins every external action to a full commit SHA', () => {
    for (const { uses } of stepsOf(workflow)) {
      if (uses) expect(uses).toMatch(/^[\w./-]+@[a-f0-9]{40}$/);
    }
  });

  it('removes checkout authentication before repository code executes', () => {
    for (const step of stepsOf(workflow)) {
      if (step.uses?.startsWith('actions/checkout@')) {
        expect(step.with?.['persist-credentials']).toBe(false);
      }
    }
  });

  it('keeps write permissions confined to deployment without repository code', () => {
    expect(workflow.permissions).toEqual({ contents: 'read' });
    for (const [id, job] of Object.entries(workflow.jobs)) {
      const permissions = job.permissions ?? workflow.permissions;
      expect(typeof permissions).toBe('object');
      if (id === 'deploy') {
        // Privileged deployment consumes the validated artifact; it must not
        // check out the repository or execute its scripts/dependencies.
        for (const step of job.steps ?? []) {
          expect(step.run).toBeUndefined();
          expect(step.uses).toMatch(
            /^actions\/(?:download-artifact|upload-pages-artifact|deploy-pages|github-script)@/,
          );
        }
      } else {
        expect(Object.values(permissions ?? {})).not.toContain('write');
        expect(JSON.stringify([workflow.env, job.env, job.steps])).not.toMatch(
          /\$\{\{\s*(?:secrets[.\[]|github\.token)/,
        );
      }
    }
  });
});

// The isolated Rune preview never publishes Pages or consumes the Node cache.
// Retain all deployment checks for every other workflow, including new ones.
const siteWorkflows = workflows.filter(
  ({ name }) => name !== 'rune-preview.yml',
);

describe.each(siteWorkflows)('$name site boundaries', ({ workflow }) => {
  it('installs dependencies when a consumer cache is unavailable', () => {
    for (const id of ['code-quality', 'test']) {
      const steps = workflow.jobs[id].steps ?? [];
      const cacheIndex = steps.findIndex(
        (step) => step.id === 'cache-node-modules',
      );
      expect(cacheIndex).toBeGreaterThanOrEqual(0);
      expect(steps[cacheIndex].uses).toMatch(/^actions\/cache\/restore@/);
      expect(steps[cacheIndex + 1]).toMatchObject({
        if: "steps.cache-node-modules.outputs.cache-hit != 'true'",
        run: 'npm ci',
      });
    }
  });

  it('checks production smoke assertions offline before publishing', () => {
    expect(
      workflow.jobs.build.steps?.some(
        (step) => step.run === 'node scripts/verify-live.mjs --export-only',
      ),
    ).toBe(true);
  });

  it('checks live routing against the same validated build without write access', () => {
    const smoke = workflow.jobs['verify-live'];
    expect(smoke.permissions).toEqual({ contents: 'read', actions: 'read' });
    const steps = smoke.steps ?? [];
    const download = steps.findIndex((step) =>
      step.uses?.startsWith('actions/download-artifact@'),
    );
    expect(download).toBeGreaterThanOrEqual(0);
    expect(steps[download].with).toEqual({ name: 'build-output', path: 'out' });
    expect(steps[download + 1].run).toBe('node scripts/verify-live.mjs');
  });

  it('configures the existing Pages site without enabling or changing it', () => {
    const build = workflow.jobs.build;
    expect(build.permissions).toEqual({ contents: 'read', pages: 'read' });
    const configure = build.steps?.find((step) =>
      step.uses?.startsWith('actions/configure-pages@'),
    );
    expect(configure?.with).toMatchObject({
      static_site_generator: 'next',
      enablement: false,
    });
  });
});

describe('Rune preview isolation', () => {
  it('only compiles, tests and uploads a read-only preview', () => {
    const runeWorkflow = workflows.find(
      ({ name }) => name === 'rune-preview.yml',
    );
    if (!runeWorkflow) throw new Error('Rune preview workflow is missing');
    const { workflow } = runeWorkflow;
    expect(Object.keys(workflow.jobs)).toEqual(['rune-preview']);
    expect(workflow.permissions).toEqual({ contents: 'read' });
    expect(workflow.jobs['rune-preview'].permissions).toBeUndefined();
    const steps = stepsOf(workflow);
    expect(steps.filter(({ uses }) => uses).map(({ uses }) => uses)).toEqual([
      expect.stringMatching(/^actions\/checkout@/),
      expect.stringMatching(/^actions\/upload-artifact@/),
      expect.stringMatching(/^actions\/upload-artifact@/),
    ]);
    expect(
      steps.some(({ run }) => run?.includes('cargo test --locked --lib')),
    ).toBe(true);
    expect(
      steps.some(({ run }) => run?.includes('scripts/build-rune-preview.sh')),
    ).toBe(true);
    expect(
      steps.some(({ run }) => run === 'python scripts/smoke-rune-browser.py'),
    ).toBe(true);
    const uploads = steps.filter(({ uses }) =>
      uses?.startsWith('actions/upload-artifact@'),
    );
    expect(uploads.map(({ with: inputs }) => inputs?.path)).toEqual([
      'tmp/rune-work-explorer/',
      'tmp/rune-browser-qa/',
    ]);
  });
});
