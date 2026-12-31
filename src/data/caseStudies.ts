/** Owner-confirmed scope; workflows below are explanatory, not internal artefacts. */
export interface CaseStudyRecord {
  slug: string;
  title: string;
  label: string;
  status: string;
  summary: string;
  scope: string;
  role: string;
  problem: string;
  approach: string;
  tools: string;
  result: string;
  next: string;
  skills: string[];
  workflow: string[];
  record: string;
}
export const caseStudies: CaseStudyRecord[] = [
  {
    slug: 'startup-kpi-dashboard',
    title: 'See which incubation applications need action',
    label: 'Workflow & dashboard',
    status: 'Developed · ongoing operations',
    summary:
      'A tracker that makes the next owner, deadline and follow-up visible before committee review.',
    scope: '30-day SLA target',
    role: 'Improved Excel trackers and developed monthly dashboards; supported evaluation notes and review preparation.',
    problem:
      'Enquiries, applications, deck references and follow-ups needed consistent records so staff could see the next action and prepare for reviews.',
    approach:
      'Organised venture stages, receipt dates, owners, evaluation notes, SharePoint references and next follow-ups. Added application deadline calculations and monthly status summaries.',
    tools:
      'Excel trackers, deadline formulas and monthly dashboards. Internal founder records, decks and committee materials are not public.',
    result:
      'A structured tracking and reporting workflow with a defined 30-day application SLA and pending/overdue indicators. Adoption, conversion uplift and time savings have not been measured here.',
    next: 'Validate field completeness and controlled values before any database migration. The database and portal remain roadmap work.',
    skills: ['Excel', 'Pipeline reporting', 'Process design'],
    workflow: [
      'Enquiry record',
      'Application received',
      'Screening & review',
      'Owner & follow-up',
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'mca-startup-intelligence',
    title: 'Prioritising companies for incubation outreach',
    label: 'Research workflow',
    status: 'Developed · enrichment in development',
    summary:
      'Structured company discovery, programme-fit fields and outreach preparation with missing contacts kept visible.',
    scope: '309 sector folders',
    role: 'Developed the MCA-data workflow, structured company and lead fields, and prepared sector-level outreach drafts.',
    problem:
      'Company records needed a repeatable structure for sector research and incubation outreach planning, with clear visibility into missing contacts.',
    approach:
      'Organised CIN, company name, location, incorporation date and sector. Defined lead identifiers, scores, priorities and programme-fit fields, alongside owners, outreach status and follow-up dates.',
    tools:
      'Python, Colab and CRM-style tabular outputs. Source records, contact information, scoring weights and internal files are not published.',
    result:
      'Records organised across 309 sector folders, with lead-prioritisation fields and outreach drafts prepared. Contact coverage for newer company cohorts remained incomplete; no campaigns or acquired leads are claimed.',
    next: 'Confirm contact-source coverage, usage permissions and validation rules before enrichment or outreach. Test prioritisation against reviewed company records.',
    skills: ['Python', 'Company research', 'Data preparation'],
    workflow: [
      'Company records',
      'Sector & geography',
      'Priority & programme fit',
      'CRM-ready fields',
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'programme-impact-reporting',
    title: 'Separate confirmed event outcomes from follow-up opportunities',
    label: 'Impact report & data collection',
    status: 'Report prepared · collection structured',
    summary:
      'An ETM impact report and NIRF collection that distinguish verified evidence from potential opportunities.',
    scope: 'ETM 2026 & NIRF',
    role: 'Prepared the ETM impact report and structured NIRF startup information collection, including conditional FDI questions.',
    problem:
      'Event interactions and institutional reporting requests needed consistent categories, source references and a distinction between confirmed developments and potential opportunities.',
    approach:
      'Consolidated startup feedback and industry interactions for ETM reporting. Organised NIRF identity, incorporation, financial, funding, employment and supporting-document fields, with routing to skip FDI detail when no FDI was reported.',
    tools:
      'Excel, Microsoft Forms-based event feedback and structured institutional forms. Individual responses and reports containing private information are not published.',
    result:
      'ETM 2026 impact report prepared and NIRF collection structured across the requested reporting categories. Potential pilot discussions were recorded as potential, not completed pilots or commercial outcomes.',
    next: 'Validate reporting periods, supporting evidence and follow-up status before updating any outcome claim.',
    skills: ['Impact reporting', 'Form design', 'Evidence review'],
    workflow: [
      'Feedback & records',
      'Evidence categories',
      'Report & validation',
      'Follow-up opportunities',
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'agri-supply-operations',
    title: 'Making agri-supply operations visible',
    label: 'payAgri · Business analysis',
    status: 'Historical professional work · 2024',
    summary:
      'Power BI KPI reporting and SQL/Python consolidation supported operational visibility and process bottleneck review.',
    scope: 'Supply-chain KPI reporting',
    role: 'Built Power BI dashboards, Python reporting tools and SQL/Pandas dataset consolidations; used BPMN to map workflow bottlenecks.',
    problem:
      'Operational and trade-related data needed to be consolidated so teams could review value-chain KPIs and process constraints.',
    approach:
      'Consolidated datasets, structured KPI reports and mapped cross-functional workflow handoffs.',
    tools:
      'Power BI, SQL, Python/Pandas and BPMN. No private company data is published.',
    result:
      'KPI reporting and process mapping were delivered. Specific savings, volumes and deployment performance are not published.',
    next: 'Check metric definitions against source records and agree responsibility for investigating exceptions.',
    skills: ['Power BI', 'SQL', 'Python', 'BPMN'],
    workflow: [
      'Source records',
      'Data consolidation',
      'KPI view',
      'Exception review',
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'agri-commodity-intelligence',
    title: 'Agri-commodity market intelligence',
    label: 'Research',
    status: 'In development',
    summary: 'Research planning for commodity-price analysis.',
    scope: 'Research in development',
    role: 'Exploring source coverage and analytical methods.',
    problem:
      'Examine commodity-price movements and the source coverage needed to interpret them.',
    approach:
      'Document source coverage, examine seasonal patterns and compare methods against a simple baseline.',
    tools:
      'Sources, licences and reproducible analysis will be documented before findings are published.',
    result: 'Findings and evaluation results have not yet been published.',
    next: 'Confirm commodity, geography, source licence and validation method.',
    skills: ['Market research'],
    workflow: [],
    record: '/projects/',
  },
];
export const featuredCaseStudies = [
  caseStudies[0],
  caseStudies[3],
  caseStudies[2],
];
