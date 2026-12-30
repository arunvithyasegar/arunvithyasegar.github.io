import Link from 'next/link';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, webPageNode } from '@/lib/schema';
import { AUTHOR_NAME, SITE_URL } from '@/lib/utils';

const path = '/startup-ecosystem/incubator-application-readiness/';
const title = 'Startup incubator application: evaluation rubric and checklist';
const description =
  'Prepare an incubation application with a five-area evidence scorecard, pitch readiness checklist, selection decision and cohort tracker fields.';

export const metadata = createPageMetadata({ title, description, path });

const criteria = [
  {
    label: 'Problem and customer',
    prompt:
      'Who faces the problem, how often, and how do they solve it today? Bring dated interviews, an observed workflow or an anonymised customer example. Separate the user from the buyer.',
  },
  {
    label: 'Solution and feasibility',
    prompt:
      'What can the team demonstrate today? Bring a prototype, test result or technical design appropriate to your stage. Identify unresolved safety, regulatory, technical or supply risks.',
  },
  {
    label: 'Market and business model',
    prompt:
      'Who might pay, for what, and why now? Show the reachable first customer segment, alternatives, initial pricing assumptions and evidence of willingness to pay. Do not confuse total market size with validated demand.',
  },
  {
    label: 'Team and execution',
    prompt:
      'Who owns product, customer development and operations? Show relevant capability, available time, recent experiments and how the team handles its largest skill gap.',
  },
  {
    label: 'Incubation fit and next milestone',
    prompt:
      'Name a specific facility, mentor or connection you need. Explain what it will unlock, how you will measure progress and what decision you can make after the next review.',
  },
];

export default function Page() {
  const url = `${SITE_URL}${path}`;
  return (
    <PageWrapper trail={path}>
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
          <p className="eyebrow">Founder worksheet · {AUTHOR_NAME}</p>
          <h1 className="post-title">{title}</h1>
          <p className="post-description">
            Prepare your incubation application, identify gaps in your pitch and
            give reviewers a consistent way to turn evidence into a decision.
            Copy or print this worksheet before your next review.
          </p>
          <p>
            This is an independent example for early-stage founders and
            incubation teams. It is not the admission rubric of Anna Incubator,
            StartupTN, AIM or any funding programme. Scores are for discussion,
            not a prediction of acceptance.
          </p>
        </header>
        <div className="post-content prose">
          <h2>1. Check eligibility before scoring</h2>
          <p>
            Confirm the actual programme’s application window, stage, sector,
            entity requirements, location, terms and mandatory documents.
            Resolve uncertainties directly with its operator. Keep eligibility
            separate from evidence quality: a high score does not override an
            eligibility rule.
          </p>
          <p>
            In Tamil Nadu, explore{' '}
            <a href="https://catalyst.startuptn.in/">StartupTN Catalyst</a> to
            find suitable incubators and use its connection form. Compare
            programme fit with the{' '}
            <Link href="/startup-ecosystem/india-incubator-checklist/">
              India incubator checklist
            </Link>
            . A connection request is not admission.
          </p>
          <h2>2. Score five evidence areas</h2>
          <p>
            Use a common scoring scale from 0 to 4. Agree what constitutes
            appropriate evidence for the applicant’s stage before reviewing. A
            pre-product venture should not need revenue simply to demonstrate a
            well-supported problem and credible validation plan.
          </p>
          <ul>
            <li>0 — No evidence available.</li>
            <li>1 — Claim or assumption only.</li>
            <li>2 — One relevant observation or initial test.</li>
            <li>
              3 — Multiple consistent observations or a well-defined test.
            </li>
            <li>4 — Strong, corroborated evidence appropriate to the stage.</li>
          </ul>
          <ol>
            {criteria.map(({ label, prompt }) => (
              <li key={label}>
                <h3>{label}</h3>
                <p>{prompt}</p>
                <p>
                  Score (0–4): ____ · Evidence reference: ____
                  <br />
                  Gap and next test: ____________________
                </p>
              </li>
            ))}
          </ol>
          <p>
            <strong>Example calculation:</strong> Each area has equal weight (20
            points). Multiply each 0–4 score by five and add the results. A
            hypothetical set of scores of 3, 2, 3, 1 and 2 yields 55 out of 100.
            The lowest score identifies where a conversation may be useful; the
            total is not an admission cutoff.
          </p>
          <h2>3. Turn the scorecard into a pitch</h2>
          <p>
            Consider a fictional farm-produce logistics startup with six
            interviews and a low-fidelity workflow prototype. Three prospective
            users described the same manual reconciliation issue; the team has
            not yet demonstrated time savings or willingness to pay. Its next
            step is a two-week trial with one willing aggregator, using an
            agreed baseline and review date. It asks the incubator for help
            finding a pilot partner and improving the test design, not for a
            generic funding promise.
          </p>
          <p>
            Use the five evidence areas to structure your pitch: problem,
            current solution, market and business model, team, and the milestone
            that incubation could unlock. Label projected figures separately
            from measured results. An expression of interest is not a paying
            customer.
          </p>
          <p>
            See the{' '}
            <Link href="/writing/a-pitch-deck-is-a-chain-of-evidence/">
              pitch evidence checklist
            </Link>{' '}
            and{' '}
            <Link href="/startup-ecosystem/pilot-to-purchase/">
              Pilot-to-Purchase Checklist
            </Link>{' '}
            for a more detailed commercial validation plan.
          </p>
          <h2>4. Record a selection decision and track the cohort</h2>
          <p>
            For programme teams: agree the rubric before opening applications,
            have reviewers assess independently, declare conflicts of interest
            and discuss differences using evidence. If the programme needs
            different weights, set and disclose them before scoring. Do not
            compare scores across different stages or programmes without
            context.
          </p>
          <p>
            Keep one restricted-access record per application. A decision such
            as invite to review, request evidence, defer, decline or offer
            incubation should include a short reason, responsible person and
            next review date. These are example statuses; use your published
            procedure and record the actual decision of the authorised panel.
          </p>
          <h3>Suggested tracker fields</h3>
          <ul>
            <li>
              Application ID, received date, programme and stage, eligibility
              status, reviewer, evidence reference and scores.
            </li>
            <li>
              Decision, decision reason, decision date, follow-up owner, next
              action and due date.
            </li>
            <li>
              For admitted startups: cohort ID, onboarding date, baseline,
              milestone, metric definition, target, actual, source and review
              date.
            </li>
          </ul>
          <p>
            Keep application review and cohort progress separate. Use a stable
            ID, avoid publishing sensitive founder or customer evidence, and
            collect only the information needed for the decision.
          </p>
          <p>
            The{' '}
            <Link href="/case-studies/startup-kpi-dashboard/">
              incubation pipeline dashboard case study
            </Link>{' '}
            illustrates how application follow-ups can be organised. For
            milestones after selection, see the{' '}
            <Link href="/writing/investment-and-impact-assessment-framework/">
              investment and impact assessment framework
            </Link>
            .
          </p>
          <h2>Original sources and further reading</h2>
          <ul>
            <li>
              <a href="https://aim.gov.in/pdf/ASSESSMENT-FRAMEWORK-FOR-STARTUP-INCUBATION-CENTRES.pdf">
                Atal Innovation Mission assessment framework
              </a>
              : KPI 2.7 describes the documentation of selection parameters,
              process stages and selection-board details. It evaluates
              incubators, not this worksheet’s scoring model.
            </li>
            <li>
              <a href="https://catalyst.startuptn.in/">StartupTN Catalyst</a>:
              official local discovery and incubator connection routes, plus
              guidance on typical startup evaluation considerations.
            </li>
            <li>
              <a href="https://www.startupindia.gov.in/content/sih/en/create-application.html">
                Startup India application and programme information
              </a>
              : explains how programme hosts can define evaluation criteria.
            </li>
            <li>
              <a href="https://help.techstars.com/support/solutions/articles/4000207080-how-does-techstars-choose-which-companies-are-accepted-into-program-">
                Techstars selection FAQ
              </a>{' '}
              and{' '}
              <a href="https://www.ycombinator.com/library/4b-how-to-pitch-your-company">
                YC’s pitch guide
              </a>
              : compare the operators’ own guidance on communicating team,
              market and progress.
            </li>
          </ul>
          <p>
            Source pages checked 30 December 2026. The scoring scale, example,
            worksheet and tracker fields above are original illustrative
            guidance, not official criteria or information about real
            applicants.
          </p>
          <p>
            <Link href="/startup-ecosystem/founder-resources/">
              Explore founder resources
            </Link>{' '}
            · <Link href="/about/">About {AUTHOR_NAME}</Link>
          </p>
        </div>
      </article>
    </PageWrapper>
  );
}
