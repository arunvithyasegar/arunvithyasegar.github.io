import { professionalWork } from './professional';

/** Owner-confirmed October–November 2026 work. Diagrams are explanatory only. */
export const ventureWork = [
  {
    id: 'pipeline-operations',
    source: 0,
    status: 'Ongoing',
    statusDetail: 'Trackers and dashboards developed; ongoing operations',
    context:
      'Startup enquiries, applications and reviews needed consistent records, clear ownership and visible follow-up requirements.',
    role: 'Improved Excel trackers and developed monthly dashboards, deadline calculations and pending/overdue indicators.',
    approach:
      'Standardised venture stages, receipt dates, owners, assessment notes, document references and next follow-ups. Defined a 30-day application tracking SLA.',
    outcome:
      'Structured enquiry and application tracking, monthly status reporting and a defined SLA. Conversion uplift, adoption and time savings have not been measured here.',
    tools: ['Excel', 'Dashboard design', 'SLA monitoring'],
    workflow: [
      'Enquiry & application',
      'Screening & owner',
      'Review & follow-up',
    ],
    evidence: '/case-studies/startup-kpi-dashboard/',
    evidenceLabel: 'Pipeline case study and explanatory workflow',
    next: 'Check field completeness and controlled values before migrating records.',
  },
  {
    id: 'evaluation-committee',
    source: 1,
    status: 'Delivered',
    statusDetail: 'Evaluation inputs and meeting preparation supported',
    context:
      'Startup reviews needed consistent venture information, deck references and meeting preparation across the presentation pipeline.',
    role: 'Prepared venture summaries and assessor-style notes; supported preparation for the 11th Incubation Committee Meeting.',
    approach:
      'Consolidated startup information and presentation slots, organised SharePoint deck links, and supported review documentation and follow-up actions.',
    outcome:
      'Venture summaries, evaluation inputs, presentation scheduling and committee-preparation documentation. Committee decisions and subsequent venture outcomes are not attributed to this support work.',
    tools: ['Excel', 'SharePoint', 'Evaluation documentation'],
    workflow: [
      'Venture summary',
      'Deck & review slot',
      'Committee preparation',
    ],
    evidence: '/resume/#experience',
    evidenceLabel: 'Role record and responsibilities',
    next: 'Keep founder statements distinct from assessor observations and track post-review actions.',
  },
  {
    id: 'incubation-architecture',
    source: 4,
    status: 'Designed',
    statusDetail: 'Design roadmap · Not deployed',
    context:
      'A future incubation data system needs longitudinal founder and venture records, consistent validation and traceable application stages.',
    role: 'Designed a phased data-engineering roadmap, persistent identifiers, entity relationships and migration requirements.',
    approach:
      'Defined founder, startup, enquiry, application and review identifiers; specified validation, SLA rules, audit trails, access controls and acceptance criteria.',
    outcome:
      'A target-state data architecture and phased implementation roadmap. The database and portal have not been deployed.',
    tools: ['Data modelling', 'Workflow design', 'Access requirements'],
    workflow: [
      'Founder & venture IDs',
      'Linked lifecycle records',
      'Validation & migration plan',
    ],
    evidence: '/resume/#experience',
    evidenceLabel: 'Role record and roadmap scope',
    next: 'Validate Excel source records, dependencies and migration acceptance criteria before implementation.',
  },
  {
    id: 'company-discovery',
    source: 3,
    status: 'In development',
    statusDetail: 'Workflow developed · Contact enrichment incomplete',
    context:
      'Company-discovery records needed sector segmentation, prioritisation fields and a consistent structure for outreach planning.',
    role: 'Developed a Python/Colab MCA intelligence workflow and prepared CRM-ready fields and sector-level email drafts.',
    approach:
      'Organised CIN, company name, location, incorporation date, lead IDs, priorities, programme fit, assignment and follow-up fields across 309 sector folders.',
    outcome:
      'A company-discovery and lead-preparation workflow organised across 309 sector folders. Complete contact coverage, campaign delivery and acquired leads are not claimed.',
    tools: ['Python', 'Google Colab', 'Company research', 'CRM field design'],
    workflow: ['Company records', 'Sector & priority', 'CRM-ready preparation'],
    evidence: '/case-studies/mca-startup-intelligence/',
    evidenceLabel: 'MCA workflow case study',
    next: 'Validate contact-source coverage and permitted use before enrichment or outreach.',
  },
  {
    id: 'impact-reporting',
    source: 2,
    status: 'Delivered',
    statusDetail: 'ETM report prepared · NIRF collection structured',
    context:
      'Event and institutional reporting required consistent categories, supporting references and a distinction between potential opportunities and confirmed outcomes.',
    role: 'Prepared the ETM 2026 impact report and structured NIRF startup information collection.',
    approach:
      'Consolidated startup feedback and industry interactions; organised incorporation, financial, funding, employment and document fields, including conditional FDI questions.',
    outcome:
      'ETM impact report prepared and NIRF collection structured. Potential pilot discussions remain potential; completed pilots, funding and commercial results are not claimed.',
    tools: ['Excel', 'Microsoft Forms', 'Impact reporting', 'Form logic'],
    workflow: [
      'Feedback & evidence',
      'Report & collection fields',
      'Validation & follow-up',
    ],
    evidence: '/case-studies/programme-impact-reporting/',
    evidenceLabel: 'Impact and institutional reporting case study',
    next: 'Confirm reporting periods, supporting evidence and follow-up status before updating outcome claims.',
  },
  {
    id: 'founder-continuity',
    source: 5,
    status: 'Exploratory',
    statusDetail:
      'Founder support documented · Continuity requirements assessed',
    context:
      'Founder resource access and organisational continuity depend on clear terms, reference records and understood system requirements.',
    role: 'Supported incubation-term documentation, resource mapping and funding research; assessed infrastructure and archival requirements.',
    approach:
      'Consolidated event leads, researched support programmes and reviewed server capacity, VM access, automation, Microsoft 365 archives and file-retention considerations.',
    outcome:
      'Founder-support documentation, structured lead records and an assessment of continuity needs. Server access, backups and monitoring implementations are not claimed.',
    tools: [
      'Operational research',
      'Documentation',
      'Microsoft 365 assessment',
    ],
    workflow: [
      'Terms & resources',
      'Operational requirements',
      'Continuity assessment',
    ],
    evidence: '/resume/#experience',
    evidenceLabel: 'Role record and assessment scope',
    next: 'Prioritise requirements and verify implementation separately from assessment.',
  },
].map(({ source, ...item }) => ({
  ...item,
  title: professionalWork[source].title,
  summary: professionalWork[source].description,
  period: 'October–November 2026 work record',
}));
