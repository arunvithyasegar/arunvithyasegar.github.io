import Link from 'next/link';
import { PageTrail } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';

const title = 'The Pilot-to-Purchase Checklist';

export const metadata = createPageMetadata({
  title,
  description:
    'A printable worksheet for deciding what a B2B pilot must prove before a paid rollout.',
  path: '/startup-ecosystem/pilot-to-purchase/',
});

const checklist = [
  {
    label: 'Current baseline',
    prompt:
      'How does the buyer handle the problem today? Record the metric, measurement period and source.',
  },
  {
    label: 'Success threshold',
    prompt:
      'What result would justify a rollout? Agree on the target, how to measure it and what would rule out a purchase.',
  },
  {
    label: 'Budget owner',
    prompt:
      'Name the person who can approve the spend. Confirm the intended scope and any procurement steps.',
  },
  {
    label: 'Decision date',
    prompt:
      'Book the review now. Agree who will bring the results and how you will decide whether to buy, retest or stop.',
  },
];

export default function Page() {
  return (
    <PageWrapper trail={`/startup-ecosystem/pilot-to-purchase/`}>
      <PageTrail path="/startup-ecosystem/pilot-to-purchase/" />
      <article className="post-page pilot-sheet">
        <header className="post-header">
          <p className="eyebrow">Founder worksheet · Arun Vithyasegar</p>
          <h1 className="post-title">{title}</h1>
          <p>
            Ask the buyer before kickoff:{' '}
            <strong>If this works, what will you buy?</strong>
          </p>
          <p className="post-description">
            Fill this out together before the trial. Use your browser’s Print
            command for a paper copy or PDF.
          </p>
        </header>
        <div className="post-content prose">
          <section aria-labelledby="worksheet">
            <h2 id="worksheet">Agree these four things</h2>
            <ol className="expertise-evidence advisory-list--ordered">
              {checklist.map(({ label, prompt }) => (
                <li key={label}>
                  <article>
                    <h3>{label}</h3>
                    <p>{prompt}</p>
                    <hr aria-hidden="true" />
                  </article>
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="example">
            <h2 id="example">Example: industrial monitoring</h2>
            <p>These are illustrative thresholds, not measured results.</p>
            <dl>
              <dt>Baseline</dt>
              <dd>Use existing maintenance logs from one production line.</dd>
              <dt>Threshold</dt>
              <dd>
                Flag agreed fault types at least 30 minutes earlier than the
                current process, with no more than two false alarms per week. If
                too few faults occur, record the result as inconclusive.
              </dd>
              <dt>Budget owner</dt>
              <dd>
                The site operations lead confirms who can approve a paid rollout
                and what procurement needs.
              </dd>
              <dt>Decision date</dt>
              <dd>
                Reserve a review after the 30-day pilot to decide on a paid
                rollout to one more line, a retest, or a stop.
              </dd>
            </dl>
          </section>
          <p className="pilot-return">
            <Link href="/startup-ecosystem/#founder-learning">
              Back to the founder learning guide
            </Link>
          </p>
        </div>
      </article>
    </PageWrapper>
  );
}
