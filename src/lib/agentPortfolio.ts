/** Public, read-only discovery. Derive facts from the same sources as the UI. */
import { advisoryAreas } from '@/data/advisory';
import { caseStudies } from '@/data/caseStudies';
import contact, { DISCORD_HANDLE } from '@/data/contact';
import { datasets } from '@/data/datasets';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';
import { professionalSummary } from '@/data/professional';
import profile from '@/data/profile.json';
import work from '@/data/resume/work';
import { ventureWork } from '@/data/ventureWork';
import { currentPosition } from '@/lib/career';
import { getAllPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/utils';

const url = (path: string) => new URL(path, SITE_URL).href;
export const evidenceGuide = [
  {
    title: 'Professional experience',
    href: '/resume/',
    detail:
      'Owner-reported roles, responsibilities and education. The JSON Resume provides a structured version.',
  },
  {
    title: 'Case studies',
    href: '/case-studies/',
    detail:
      'Arun describes his role, approach and deliverables. The interactive application tracker uses fictional records. Internal records stay private.',
  },
  {
    title: 'Public analytical projects',
    href: '/projects/',
    detail:
      'Saved notebook outputs with source-code links, methods and interpretation limits. Historical examples are not live data.',
  },
  {
    title: 'Working frameworks',
    href: '/services/',
    detail:
      'Approaches to growth, board reporting, investment evidence and analysis. These are not a record of completed client mandates.',
  },
  {
    title: 'Founder learning guide',
    href: '/startup-ecosystem/#founder-learning',
    detail:
      'An original suggested pathway with practical exercises and an attributed Stanford Launchpad reference based on owner-supplied excerpts. Not a Stanford curriculum summary, affiliation or credential.',
  },
  {
    title: 'Founder resource library',
    href: '/startup-ecosystem/founder-resources/',
    detail: `${founderNoteCount} linked YC Startup School notes across ${founderTopics.length} strategy topics, an attributed Stanford lecture playlist and original practical exercises. Independent collection, not an official curriculum or credential.`,
  },
  {
    title: 'India incubator checklist',
    href: '/startup-ecosystem/india-incubator-checklist/',
    detail:
      'A practical comparison checklist for Indian founders, including programme terms, resources, eligibility and milestones. Verify details with the original operator.',
  },
  {
    title: 'Incubator application evaluation rubric',
    href: '/startup-ecosystem/incubator-application-readiness/',
    detail:
      'An independent founder readiness worksheet, evidence scoring example and cohort tracker fields. Not official selection criteria or a record of real applicants.',
  },
  {
    title: 'Reading list',
    href: '/writing/#reading-list',
    detail:
      'A personal book shortlist attributed to an owner-supplied Intellectual Edge excerpt, with original notes. Inclusion does not mean completed reading or institutional endorsement.',
  },
  {
    title: 'Writing',
    href: '/writing/',
    detail:
      'Authored notes with publication dates. Use the article date rather than a page build time when citing.',
  },
];
export function buildAgentPortfolio() {
  const current = currentPosition(work);
  return {
    schemaVersion: '1.0',
    canonicalUrl: `${SITE_URL}/`,
    name: profile.name,
    summary: professionalSummary,
    location: profile.currentCity,
    currentRole: current
      ? {
          title: current.position,
          organisation: current.name,
          startDate: current.startDate,
          source: url('/resume/#experience'),
        }
      : null,
    contact: {
      email: profile.email,
      page: url('/contact/'),
      profiles: contact
        .filter((item) => !item.link.startsWith('mailto:'))
        .map((item) => ({
          name: item.label,
          url: item.link,
          ...(item.id === 'discord' ? { username: DISCORD_HANDLE } : {}),
        })),
    },
    evidenceGuide: evidenceGuide.map((item) => ({
      ...item,
      href: url(item.href),
    })),
    professionalWork: ventureWork.map((item) => ({
      title: item.title,
      url: url(`/projects/#${item.id}`),
      period: item.period,
      status: item.statusDetail,
      role: item.role,
      approach: item.approach,
      outcomeAndLimits: item.outcome,
      evidence: url(item.evidence),
      tools: item.tools,
    })),
    caseStudies: caseStudies.map((item) => ({
      title: item.title,
      url: url(`/case-studies/${item.slug}/`),
      status: item.status,
      scope: item.scope,
      role: item.role,
      problem: item.problem,
      approach: item.approach,
      outputAndLimits: item.result,
      nextStep: item.next,
      evidence: url(item.record),
    })),
    projects: datasets.map((item) => ({
      title: item.title,
      url: url(`/projects/${item.slug}/`),
      source: item.source,
      method: item.method,
      findings: item.findings,
      limitations: item.limitations,
      dataFreshness: item.updated,
      code: item.code,
      ...(item.dashboard ? { demo: item.dashboard } : {}),
    })),
    frameworks: advisoryAreas.map((item) => ({
      title: item.title,
      url: url(`/services/${item.slug}/`),
      summary: item.summary,
      status: 'Working approach; not a completed-client-deliverable claim',
    })),
    writing: getAllPosts()
      .filter((post) => !post.draft)
      .map((post) => ({
        title: post.title,
        published: post.date,
        summary: post.description,
        url: url(`/writing/${post.slug}/`),
      })),
    resources: {
      guide: url('/agents/'),
      json: url('/portfolio.json'),
      resume: url('/resume.json'),
      markdownIndex: url('/llms.txt'),
      fullMarkdown: url('/llms-full.txt'),
      sitemap: url('/sitemap.xml'),
      rss: url('/feed.xml'),
    },
    scope:
      'Personal professional portfolio. Official incubation applications and announcements belong to https://annaincubator.org/. No private founder, committee or company-contact records are included.',
  };
}
export function agentIndexMarkdown() {
  const data = buildAgentPortfolio();
  return `# ${data.name}\n\n> ${data.summary}\n\nPersonal portfolio in ${data.location}. ${data.currentRole ? `${data.currentRole.title} at ${data.currentRole.organisation}.` : ''}\n\n## Public sources\n\n${data.evidenceGuide.map((item) => `- [${item.title}](${item.href}): ${item.detail}`).join('\n')}\n\n## Machine-readable resources\n\n${Object.entries(
    data.resources,
  )
    .map(([name, href]) => `- [${name}](${href})`)
    .join(
      '\n',
    )}\n\n## Scope and attribution\n\n${data.scope}\n\nCite the relevant canonical page and preserve its status, source dates and limitations. Development, roadmap design and potential opportunities are distinct from deployment, measured gains and confirmed outcomes. This is a convenience index, not a ranking or citation guarantee.\n`;
}
export function fullPortfolioMarkdown() {
  const data = buildAgentPortfolio();
  return `${agentIndexMarkdown()}\n## Professional work\n\n${data.professionalWork.map((item) => `### ${item.title}\n\nSource: ${item.url}\n\nPeriod: ${item.period}\n\nStatus: ${item.status}\n\nRole: ${item.role}\n\nApproach: ${item.approach}\n\nOutcome and limits: ${item.outcomeAndLimits}\n\nEvidence: ${item.evidence}`).join('\n\n')}\n\n## Case studies\n\n${data.caseStudies.map((item) => `### ${item.title}\n\nSource: ${item.url}\n\nStatus: ${item.status}\n\nScope: ${item.scope}\n\nRole: ${item.role}\n\nProblem: ${item.problem}\n\nApproach: ${item.approach}\n\nOutput and limits: ${item.outputAndLimits}\n\nNext step: ${item.nextStep}`).join('\n\n')}\n\n## Analytical projects\n\n${data.projects.map((item) => `### ${item.title}\n\nSource page: ${item.url}\n\nData: ${item.source}\n\nMethod: ${item.method}\n\nFindings: ${item.findings}\n\nLimits: ${item.limitations}\n\nFreshness: ${item.dataFreshness}\n\nCode: ${item.code}`).join('\n\n')}\n\n## Published writing\n\n${getAllPosts()
    .filter((post) => !post.draft)
    .map(
      (post) =>
        `### ${post.title}\n\nSource: ${url(`/writing/${post.slug}/`)}\n\nPublished: ${post.date}\n\n${post.content}`,
    )
    .join('\n\n')}\n`;
}
