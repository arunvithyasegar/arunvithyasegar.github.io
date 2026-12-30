import Link from 'next/link';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, webPageNode } from '@/lib/schema';
import { AUTHOR_NAME, SITE_URL } from '@/lib/utils';

const path = '/startup-ecosystem/india-incubator-checklist/';
const title = 'How to choose a startup incubator in India';
const description =
  'Arun Vithyasegar’s practical founder checklist for comparing Indian startup incubators: stage fit, infrastructure, mentoring, funding, programme terms and milestones.';

export const metadata = createPageMetadata({ title, description, path });

const criteria = [
  {
    question: 'Does the incubator support your stage and sector?',
    evidence:
      'Ask what the programme considers an idea, prototype, pilot or growth-stage startup. Check the actual eligibility and whether mentors have experience in your sector.',
  },
  {
    question:
      'Can it help remove your next technical or commercial bottleneck?',
    evidence:
      'Find out which labs, mentors, test facilities, customer introductions or technical partners you can actually use. Ask about availability, access conditions and fees.',
  },
  {
    question: 'What evidence is expected before selection?',
    evidence:
      'Prepare a concise problem statement, customer evidence, product demo or prototype if available, business model assumptions, team responsibilities and the next specific milestone.',
  },
  {
    question: 'What is included, and what does it cost?',
    evidence:
      'Request written programme terms: fees, equity or warrants, duration, IP and confidentiality, location requirements, reporting, graduation and exit conditions. Do not compare headline benefits without reading their terms.',
  },
  {
    question: 'What financial support is real and current?',
    evidence:
      'Distinguish a grant, reimbursable award, loan, equity investment, cloud credit and investor introduction. Verify scheme eligibility, open application dates and disbursement conditions on the official website. An incubation offer is not a funding guarantee.',
  },
  {
    question: 'How will you know the programme is working?',
    evidence:
      'Agree on a milestone and review date: for example, a validated prototype, named design partner, completed product trial or evidence of a paying customer. Record the baseline, responsible person and decision at each review.',
  },
];

export default function Page() {
  const url = `${SITE_URL}${path}`;
  return (
    <PageWrapper trail={`/startup-ecosystem/india-incubator-checklist/`}>
      <SchemaGraph
        nodes={[
          webPageNode({ url, name: title, description, hasBreadcrumb: true }),
          breadcrumbNode(url, [
            { name: 'Home', url: `${SITE_URL}/` },
            {
              name: 'Startup ecosystem',
              url: `${SITE_URL}/startup-ecosystem/`,
            },
            { name: title, url },
          ]),
        ]}
      />
      <article className="post-page">
        <header className="post-header">
          <p className="eyebrow">Founder guide · {AUTHOR_NAME}</p>
          <h1 className="post-title">{title}</h1>
          <p className="post-description">
            A practical comparison framework for founders, especially teams
            looking for incubation support in Chennai, Tamil Nadu and across
            India.
          </p>
          <p>
            My work in incubation operations at Anna Incubator involves startup
            screening, pipeline records, evaluation documentation and progress
            reporting. This personal guide translates those general lessons into
            questions founders can ask any incubator. It is not an official
            admission policy, ranking or grant application.
          </p>
        </header>
        <div className="post-content prose">
          <h2>Incubator or accelerator?</h2>
          <p>
            Incubators often support early validation and development, while
            accelerators commonly organise support around an intensive programme
            or cohort. The labels are not guarantees: compare what each
            programme actually provides and what it expects from participants.
          </p>
          <h2>Six questions to ask before applying</h2>
          <p>
            Use the questions below to compare two or three incubators against
            your next milestone. Score each answer as confirmed, unclear or
            unavailable; ask for written evidence where the difference matters.
          </p>
          <ol>
            {criteria.map(({ question, evidence }) => (
              <li key={question}>
                <h3>{question}</h3>
                <p>{evidence}</p>
              </li>
            ))}
          </ol>
          <p>
            Preparing your own application? Use the{' '}
            <Link href="/startup-ecosystem/incubator-application-readiness/">
              incubator application evaluation rubric
            </Link>{' '}
            to assess evidence, practise your pitch and plan your next
            milestone.
          </p>
          <h2>Where to start your search in India</h2>
          <ul>
            <li>
              <a href="https://www.aim.gov.in/atal-incubation-centres.php">
                Atal Innovation Mission — Atal Incubation Centres
              </a>
              : programme background and the national AIC network.
            </li>
            <li>
              <a href="https://catalyst.startuptn.in/">StartupTN Catalyst</a>:
              explore Tamil Nadu’s incubator ecosystem and connection routes for
              startups and innovators.
            </li>
            <li>
              <a href="https://annaincubator.org/incubation/">Anna Incubator</a>
              : official information on incubation support in Chennai. For
              current application instructions, use the employer’s site
              directly.
            </li>
            <li>
              <a href="https://seedfund.startupindia.gov.in/">
                Startup India Seed Fund Scheme
              </a>
              : official scheme information. The portal states its startup
              application deadline was 31 May 2026; do not treat historical
              information as an open funding call.
            </li>
          </ul>
          <p>
            Official source pages checked 25 December 2026. Programmes, criteria
            and availability can change, so confirm current details directly
            with the programme operator before committing.
          </p>
          <h2>How to make your next meeting useful</h2>
          <p>
            Bring a one-page summary with your problem, customer, evidence,
            proposed test, resource gap and target review date. Ask the
            incubator which part of that gap it can help address. A clear next
            decision is more valuable than a long list of generic support
            services.
          </p>
          <p>
            For an industrial B2B trial, see the{' '}
            <Link href="/startup-ecosystem/pilot-to-purchase/">
              Pilot-to-Purchase Checklist
            </Link>
            . For the operations side, explore the{' '}
            <Link href="/case-studies/startup-kpi-dashboard/">
              incubation pipeline dashboard case study
            </Link>
            .
          </p>
          <p>
            <Link href="/startup-ecosystem/">
              Explore the founder learning guide
            </Link>{' '}
            · <Link href="/about/">About {AUTHOR_NAME}</Link>
          </p>
        </div>
      </article>
    </PageWrapper>
  );
}
