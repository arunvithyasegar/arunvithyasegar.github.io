import { execFileSync } from 'node:child_process';

// Only report dates supported by source history. A shallow checkout makes
// every file appear to have changed in the tip commit.
let shallow: boolean | undefined;
export function modified(path: string): string | undefined {
  const [, section, slug] = path.split('/');
  const collections: Record<string, string> = {
    'case-studies': 'caseStudies',
    projects: 'projects',
    services: 'advisory',
  };
  const source = path.startsWith('/writing/topics/')
    ? 'src/data/topics.ts'
    : path.startsWith('/perspectives/')
      ? 'public' + path + 'index.html'
      : section === 'writing' && slug
        ? 'content/writing/' + slug + '.md'
        : slug && collections[section]
          ? 'src/data/' + collections[section] + '.ts'
          : 'app' + path + 'page.tsx';
  try {
    shallow ??=
      execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
        encoding: 'utf8',
      }).trim() === 'true';
    if (shallow) return;
    const sources = [source];
    if (!slug && collections[section])
      sources.push('src/data/' + collections[section] + '.ts');
    if (path === '/writing/') sources.push('content/writing');
    if (path === '/resume/') sources.push('src/data/resume');
    if (path === '/about/') sources.push('src/data/about.ts');
    if (slug === 'founder-resources')
      sources.push(
        'src/data/founder-resources.ts',
        'src/components/Founders/AiSkillTree.tsx',
      );
    return (
      execFileSync('git', ['log', '-1', '--format=%cI', '--', ...sources], {
        encoding: 'utf8',
      }).trim() || undefined
    );
  } catch {
    return undefined;
  }
}
