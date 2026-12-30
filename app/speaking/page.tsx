import Link from 'next/link';
import { PageTrail } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata({
  title: 'Professional discussions & knowledge sharing',
  description:
    'Discuss incubation pipeline reporting, company research, programme impact and practical KPI definitions with Arun Vithyasegar.',
  path: '/speaking/',
});
const topics = [
  {
    title: 'Making a startup pipeline review-ready',
    detail:
      'Stage definitions, application deadlines, ownership and follow-ups: the operational details behind a useful monthly dashboard.',
    href: '/case-studies/startup-kpi-dashboard/',
    label: 'Read the pipeline case study',
  },
  {
    title: 'From company records to a research workflow',
    detail:
      'Sector segmentation, missing contact coverage and CRM-ready fields, drawing on the MCA company-discovery workflow.',
    href: '/case-studies/mca-startup-intelligence/',
    label: 'Explore the research workflow',
  },
  {
    title: 'Reporting impact without overstating outcomes',
    detail:
      'Separate event activity, reported interactions, potential opportunities and confirmed outcomes before writing an impact narrative.',
    href: '/case-studies/programme-impact-reporting/',
    label: 'Read the reporting case study',
  },
  {
    title: 'KPI definitions before dashboard design',
    detail:
      'ARR, retention and board reporting as working frameworks: agree on the definition, observation window and decision before choosing the chart.',
    href: '/writing/a-board-ready-arr-and-kpi-dashboard/',
    label: 'Read the ARR and KPI note',
  },
];
export default function Page() {
  return (
    <PageWrapper trail={`/speaking/`}>
      <PageTrail path="/speaking/" />
      <article className="consulting-page">
        <header className="consulting-intro">
          <h1 className="page-title">Ideas worth working through together.</h1>
          <p className="page-subtitle">
            Practical conversations about startup operations, evidence and
            clearer decisions.
          </p>
        </header>
        <p>
          I’m happy to exchange methods with founders, analysts, students and
          ecosystem teams. My strongest starting points are the workflows I have
          developed or supported, alongside the analytical questions I explore
          in public.
        </p>
        <section className="consulting-section">
          <h2>Topics I can contribute to</h2>
          {topics.map((topic) => (
            <div key={topic.href}>
              <h3>{topic.title}</h3>
              <p>{topic.detail}</p>
              <Link href={topic.href}>{topic.label}</Link>
            </div>
          ))}
        </section>
        <section className="consulting-section">
          <h2>Start with a question</h2>
          <p>
            A focused discussion, student interaction or working session is
            easier to shape around a specific question. Share the audience,
            topic, proposed format and timing, and I can confirm whether it
            fits.
          </p>
          <Link href="/contact/" className="button">
            Start a conversation
          </Link>
        </section>
        <section className="consulting-section">
          <h2>Public session records</h2>
          <p>
            No verified public speaking recordings or event credits are listed
            yet. The links above are work samples and authored notes, rather
            than claims of past speaking engagements.
          </p>
        </section>
      </article>
    </PageWrapper>
  );
}
