/** Examples illustrate decisions. The role and result fields describe the work itself. */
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
  result: string;
  next: string;
  skills: string[];
  examples?: { observation: string; action: string }[];
  record: string;
}

export const caseStudies: CaseStudyRecord[] = [
  {
    slug: 'startup-kpi-dashboard',
    title: 'Which applications need follow-up?',
    label: 'Application tracking',
    status: 'Ongoing',
    summary:
      'I updated the Excel tracker to flag applications past the 30-day review deadline and show who needs to act.',
    scope: '30-day review window',
    problem:
      'Before a review, the team needs to know when each application arrived, where to find the pitch deck and what the founder is waiting for.',
    role: 'I improved the Excel trackers at Anna Incubator and built monthly dashboards for the team. I also helped prepare evaluation notes.',
    approach:
      'I used the application receipt date to calculate the deadline. Each record links the current stage and owner to evaluation notes, the deck in SharePoint and the next follow-up.',
    result:
      'The tracker flags pending and overdue applications. The monthly dashboard summarises their status. We have no measurement of time saved or changes in conversion.',
    next: 'Before moving the tracker to a database, I would check for missing fields and inconsistent stage names. The database and portal are still at the planning stage.',
    skills: ['Excel', 'SharePoint', 'Dashboard design'],
    record: '/resume/#experience',
  },
  {
    slug: 'mca-startup-intelligence',
    title: 'Which companies fit the programme?',
    label: 'Company research',
    status: 'Contact research ongoing',
    summary:
      'I used Python to group companies by sector and flag gaps in contact details before outreach.',
    scope: 'Sector research and outreach planning',
    problem:
      'A company can fit the programme even when its contact details are missing. The team needed to see both facts before deciding whom to approach.',
    role: 'I built a workflow in Google Colab for records from the Ministry of Corporate Affairs (MCA) and drafted outreach emails by sector.',
    approach:
      'I grouped company identifiers, names, locations and incorporation dates by sector. I added separate fields for programme fit, priority, owner, outreach status and the next follow-up.',
    result:
      'I organised the records into 309 sector folders and prepared them for a contact database. Newer companies still had gaps in contact details. The work covered preparation only, with no campaign or acquisition results.',
    next: 'I would check the source and permitted use of each contact, then test the priority scores against a sample of records reviewed by the team.',
    skills: ['Python', 'Google Colab', 'Company research'],
    examples: [
      {
        observation: 'Good sector fit, missing email address',
        action: 'Check permitted contact sources before drafting a message.',
      },
      {
        observation: 'Contact available, programme fit unclear',
        action:
          'Review the sector and location before prioritising the company.',
      },
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'programme-impact-reporting',
    title: 'Which pilot opportunities are confirmed?',
    label: 'Impact reporting',
    status: 'Report prepared',
    summary:
      'I separated early pilot discussions from confirmed outcomes so the team could see what still needed checking.',
    scope: 'Event feedback and institutional reporting',
    problem:
      'A promising conversation can sound like a completed pilot in an event report. The team needed a way to preserve that lead without overstating the result.',
    role: 'I prepared the ETM 2026 impact report from startup feedback and industry interactions. I also designed the collection of startup information for the National Institutional Ranking Framework (NIRF).',
    approach:
      'For the event report, I grouped feedback by evidence and follow-up status. For NIRF, I organised company, funding, employment and supporting records. Startups reporting no foreign direct investment could skip the detailed investment questions.',
    result:
      'The report kept possible pilots open for follow-up. A discussion alone cannot establish a completed pilot or a commercial result. I included fields for supporting documents in the NIRF form.',
    next: 'I would verify the reporting period, supporting records and latest follow-up before changing the status of a potential pilot.',
    skills: ['Excel', 'Microsoft Forms', 'Impact reporting'],
    examples: [
      {
        observation: 'An event report documents a meeting',
        action: 'Record a confirmed interaction with the date and source.',
      },
      {
        observation: 'An industry partner asks about a trial',
        action: 'Record a potential pilot and follow up with the founder.',
      },
      {
        observation: 'A founder reports a completed trial',
        action: 'Verify the dates and supporting records before counting it.',
      },
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'agri-supply-operations',
    title: 'Where do supply orders get stuck?',
    label: 'Supply-chain analysis',
    status: 'payAgri · 2024',
    summary:
      'At payAgri, I built Power BI dashboards and mapped handoffs to help the team spot supply-chain bottlenecks.',
    scope: 'Supply-chain KPI reporting',
    problem:
      'With operational and trade records in different datasets, the team needed a common view of supply-chain performance and the handoffs that could slow an order down.',
    role: 'At payAgri, I built Power BI dashboards and Python reporting tools. I also mapped the business processes that connected the teams handling each order.',
    approach:
      'I combined datasets with SQL and Pandas, organised the key performance indicators and used Business Process Model and Notation (BPMN) to trace handoffs across teams.',
    result:
      'I delivered the reports and process maps. This summary excludes private company data and makes no estimate of savings, order volumes or system performance.',
    next: 'I would check metric definitions against the source records and agree who should investigate each exception.',
    skills: ['Power BI', 'SQL', 'Python', 'BPMN'],
    examples: [
      {
        observation: 'Orders pending',
        action:
          'Count distinct order IDs still open and check how long each has been waiting.',
      },
      {
        observation: 'Received vs planned',
        action:
          'Compare the quantity received with the planned procurement quantity.',
      },
      {
        observation: 'Data exceptions',
        action:
          'Flag missing identifiers or quantities for validation before reporting.',
      },
    ],
    record: '/resume/#experience',
  },
  {
    slug: 'agri-commodity-intelligence',
    title: 'How do commodity prices vary by season?',
    label: 'Research plan',
    status: 'In development',
    summary:
      'I’m exploring which agricultural price records could support a seasonal comparison.',
    scope: 'Agricultural commodity prices',
    problem:
      'Prices can vary across markets as well as seasons. A comparison needs consistent locations and reporting periods.',
    role: 'I’m reviewing potential sources and ways to compare seasonal movements.',
    approach:
      'I plan to document source coverage and compare seasonal patterns against a simple baseline.',
    result: 'No findings or evaluation results have been published.',
    next: 'Select the commodity and market, confirm the data licence and specify how to test the comparison.',
    skills: ['Market research'],
    record: '/projects/',
  },
];

export const featuredCaseStudies = [
  caseStudies[0],
  caseStudies[3],
  caseStudies[2],
];
