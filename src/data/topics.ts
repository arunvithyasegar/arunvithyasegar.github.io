const board = 'a-board-ready-arr-and-kpi-dashboard';
const pitch = 'a-pitch-deck-is-a-chain-of-evidence';
const impact = 'investment-and-impact-assessment-framework';
const retention = 'retention-starts-with-a-clear-customer-action';
const pipeline = 'startup-kpi-dashboard';
const companies = 'mca-startup-intelligence';
const programme = 'programme-impact-reporting';

export const topics = [
  {
    slug: 'startup-incubation-india',
    title: 'Startup Incubation in India for Founders',
    intro:
      'Compare an incubator’s stage fit, mentoring and terms with your next milestone. Then see how a programme team tracks applications and assigns follow-up work.',
    notes: [pitch, impact],
    cases: [pipeline],
    guide: '/startup-ecosystem/india-incubator-checklist/',
  },
  {
    slug: 'tamil-nadu',
    title: 'Tamil Nadu Startup Networks and Research',
    intro:
      'Start with the Tamil Nadu directory to find StartupTN and founder networks. Use the company research case to see how to check fit before reaching out.',
    notes: [pitch, retention],
    cases: [companies, programme],
    guide: '/startup-ecosystem/',
  },
  {
    slug: 'board-dashboards',
    title: 'Startup KPI and ARR Dashboards for Boards',
    intro:
      'Which decision should a board make from a change in ARR? Trace the number to retention and customer activity, then compare it with an operational dashboard.',
    notes: [board, retention, impact],
    cases: [pipeline],
    guide: '/services/board-reporting-kpi/',
  },
  {
    slug: 'investment-assessment',
    title: 'Investment Assessment for Startup Teams',
    intro:
      'Test a funding request against customer evidence, market research and financial assumptions. Compare the pitch deck with the questions in an investment review.',
    notes: [impact, pitch, board],
    cases: [companies, 'agri-commodity-intelligence'],
    guide: '/services/corporate-fundraising-strategy/',
  },
  {
    slug: 'impact-assessment',
    title: 'Impact Assessment for Startup Programmes',
    intro:
      'What can programme feedback establish? Follow an example from ETM 2026 and use the review template to distinguish verified outcomes from possible next steps.',
    notes: [impact, board],
    cases: [programme],
    guide: '/services/investment-impact-assessment/',
  },
  {
    slug: 'idea-validation',
    title: 'Idea Validation and Early Customer Tests',
    intro:
      'Choose a customer action that would support your idea. Compare it with repeat behaviour and use the pilot worksheet to define what would justify a purchase.',
    notes: [retention, pitch],
    cases: [companies],
    guide: '/startup-ecosystem/pilot-to-purchase/',
  },
  {
    slug: 'founder-resources',
    title: 'Founder Resources and Startup Templates',
    intro:
      'Choose an exercise for the question in front of you. Start with a customer problem, collect evidence for a pitch or use a reporting template to review growth.',
    notes: [pitch, retention, board, impact],
    cases: [pipeline, programme],
    guide: '/startup-ecosystem/founder-resources/',
  },
];
export const topicPath = (slug: string): `/writing/topics/${string}/` =>
  `/writing/topics/${slug}/`;
