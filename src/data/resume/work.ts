/** Based on the JSON Resume work item, with a local `commitment` extension. */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  /** The source establishes a start, but not whether this role is still active. */
  currentStatusUnknown?: boolean;
  /**
   * Marks an open-ended role that ran alongside the primary career. Omitted
   * means full-time; `sortPositions` uses this to keep an enduring side role
   * from outranking every later full-time position.
   */
  commitment?: 'part-time';
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'AIC–Anna University Incubation Foundation',
    position: 'Senior Associate – Incubation',
    url: 'https://annaincubator.org/',
    startDate: '2026-10-05',
    summary:
      'In October and November 2026, I helped prepare committee reviews and researched university resources and seed funding programmes for founders.',
    highlights: [
      'Added owners, follow-ups and 30-day deadlines to Excel trackers. Built monthly dashboards to report on application status.',
      'Reviewed pitch decks and summarised founder needs and product readiness. Organised decks in SharePoint for the 11th Incubation Committee meeting.',
      'Separated potential pilots from confirmed outcomes in the ETM 2026 impact report. Added conditional questions on foreign direct investment to NIRF forms.',
      'Used Python in Colab to group Ministry of Corporate Affairs records into 309 sector folders and flag missing contacts before outreach.',
      'Planned a phased migration from Excel to a database with validation and access controls. Assessed server and Microsoft 365 archiving needs.',
    ],
  },
  {
    name: 'Agathium',
    currentStatusUnknown: true,
    position: 'Business Data Analyst (Contractual)',
    url: 'https://agathium.com',
    startDate: '2025-01-01',
    highlights: [
      'Built Power BI dashboards with SQL data to compare sector growth across regions.',
      'Analysed foreign investment and employment trends for delegation briefings. Prepared investment models and policy documents for a unified insurance system.',
      'Redesigned business processes in ARIS and led Agile project delivery.',
    ],
  },
  {
    name: 'payAgri',
    position: 'Business Analyst',
    url: 'https://payagri.com',
    startDate: '2024-03-01',
    highlights: [
      'Mapped agricultural supply chains using BPMN to identify bottlenecks and assessed risks to export compliance.',
      'Built Power BI dashboards and Python reports to track supply chain performance. Combined trade data with SQL and Pandas to support export promotion in Tamil Nadu.',
      'Wrote policy briefs and assessed expected returns for grant proposals.',
    ],
    endDate: '2024-12-31',
  },
  {
    name: 'Rubus Digitals',
    position: 'Data Analyst Intern',
    url: 'https://rubusdigitals.com',
    startDate: '2024-01-01',
    highlights: [
      'Used exploratory data analysis and financial modelling to inform pricing decisions for digital commerce partners.',
      'Optimised PostgreSQL queries, integrated supply chain data streams using MQTT and built Power BI dashboards to monitor product performance.',
    ],
    endDate: '2024-03-31',
  },
  {
    name: 'StartupTN',
    position: 'Business Analyst Intern',
    url: 'https://startuptn.in',
    startDate: '2022-12-01',
    highlights: [
      'Built SQL and Power BI dashboards to track startup performance and funding across Tamil Nadu.',
      'Prepared policy briefs for the Startup India Ranking 2022, researched innovation clusters and supported investor onboarding.',
    ],
    endDate: '2023-05-31',
  },
];
export default work;
