import { professionalWork } from './professional';

export const venturePeriod = 'October–November 2026';

/** These steps explain the work without disclosing internal records. */
export const ventureWork = [
  {
    id: 'pipeline-operations',
    source: 0,
    status: 'Ongoing',
    statusDetail: 'Trackers and dashboards developed for ongoing reviews',
    context:
      'The team needs to see which applications need attention before each review.',
    role: 'I improved the Excel trackers and built monthly dashboards.',
    approach:
      'I linked each application to a review stage, owner, deck and follow-up. The receipt date sets a 30-day deadline.',
    outcome:
      'The tracker flags pending and overdue applications. We have no measurements of adoption, time saved or changes in conversion.',
    tools: ['Excel', 'Dashboard design', 'Deadline tracking'],
    workflow: [
      'Enquiry and application',
      'Screening and assignment',
      'Review and follow-up',
    ],
    evidence: '/case-studies/startup-kpi-dashboard/',
    evidenceLabel: 'Try the application tracker',
    next: 'Check for incomplete records and inconsistent field values before migration.',
  },
  {
    id: 'evaluation-committee',
    source: 1,
    status: 'Supported',
    statusDetail:
      'Prepared evaluation notes and supported the committee meeting',
    context:
      'Reviewers needed the right founder, pitch deck and supporting notes for each presentation slot.',
    role: 'I prepared venture summaries and assessment notes for startup reviews and supported the 11th Incubation Committee meeting.',
    approach:
      'I coordinated the presentation schedule, organised deck links in SharePoint and helped document follow-up actions.',
    outcome:
      'The committee had a schedule, pitch decks and review notes. Decisions about each venture belonged to the committee.',
    tools: ['Excel', 'SharePoint', 'Evaluation notes'],
    workflow: [
      'Venture summary',
      'Deck and review slot',
      'Committee preparation',
    ],
    evidence: '/resume/#experience',
    evidenceLabel: 'View my responsibilities',
    next: 'Separate founder statements from assessor observations and track actions after each review.',
  },
  {
    id: 'incubation-architecture',
    source: 4,
    status: 'Designed',
    statusDetail: 'Migration roadmap designed, deployment pending',
    context:
      'The same founder may appear at several points in the application process.',
    role: 'I designed a phased plan for moving the Excel records to a database.',
    approach:
      'I mapped the relationships between founder, startup, enquiry, application and review identifiers. I specified validation rules, review deadlines, audit trails, access controls and acceptance criteria.',
    outcome:
      'I produced a migration roadmap. The database and portal remain at the design stage.',
    tools: ['Data modelling', 'Workflow design', 'Access requirements'],
    workflow: ['Founder and venture IDs', 'Linked records', 'Migration checks'],
    evidence: '/resume/#experience',
    evidenceLabel: 'View my responsibilities',
    next: 'Check the Excel records against the migration criteria.',
  },
  {
    id: 'company-discovery',
    source: 3,
    status: 'Contact research ongoing',
    statusDetail: 'Workflow developed, contact coverage incomplete',
    context:
      'Outreach planning requires a view of potential companies and gaps in their contact details.',
    role: 'I used Python in Google Colab to organise company records from the Ministry of Corporate Affairs.',
    approach:
      'I grouped records by sector, company number, location and incorporation date. I added fields for priority, programme fit, owner and follow-up.',
    outcome:
      'The work produced 309 sector folders and draft outreach emails. Some contact details were still missing. Campaign delivery and acquired leads were outside this work.',
    tools: ['Python', 'Google Colab', 'Company research', 'CRM field design'],
    workflow: [
      'Company records',
      'Sector and priority',
      'Outreach preparation',
    ],
    evidence: '/case-studies/mca-startup-intelligence/',
    evidenceLabel: 'See how I assessed programme fit',
    next: 'Verify contact sources and permission to use them before outreach.',
  },
  {
    id: 'impact-reporting',
    source: 2,
    status: 'Report prepared',
    statusDetail: 'ETM report prepared and NIRF collection structured',
    context:
      'Event discussions and institutional reporting both require evidence for each outcome.',
    role: 'I prepared the ETM 2026 impact report and structured the NIRF startup data collection.',
    approach:
      'I combined feedback from startups with notes on industry interactions. The form covered incorporation, finances, funding, employment and supporting documents, with conditional questions on foreign investment.',
    outcome:
      'The report kept pilot discussions separate from verified developments. A conversation alone cannot establish a completed pilot, funding or a commercial result.',
    tools: ['Excel', 'Microsoft Forms', 'Impact reporting', 'Form logic'],
    workflow: [
      'Feedback and evidence',
      'Report and collection fields',
      'Follow-up checks',
    ],
    evidence: '/case-studies/programme-impact-reporting/',
    evidenceLabel: 'See how I checked pilot opportunities',
    next: 'Check reporting periods, supporting records and follow-up status before updating an outcome.',
  },
  {
    id: 'founder-continuity',
    source: 5,
    status: 'Assessed',
    statusDetail:
      'Founder support documented and continuity requirements assessed',
    context:
      'Founders need to know what support is available and how to access it.',
    role: 'I helped document incubation terms, map university resources and research seed funding programmes.',
    approach:
      'I consolidated event contacts and assessed server capacity, virtual machine access, automation, Microsoft 365 archives and file retention.',
    outcome:
      'I prepared founder resources, contact records and a list of technical requirements. My role covered assessment only for server access, backups and monitoring.',
    tools: [
      'Operational research',
      'Documentation',
      'Microsoft 365 assessment',
    ],
    workflow: [
      'Terms and resources',
      'Operational requirements',
      'Continuity assessment',
    ],
    evidence: '/resume/#experience',
    evidenceLabel: 'View my responsibilities',
    next: 'Prioritise requirements and check the implementation of each one.',
  },
].map(({ source, ...item }) => ({
  ...item,
  title: professionalWork[source].title,
  summary: professionalWork[source].description,
  period: venturePeriod,
}));
