import Link from 'next/link';
import LightBeamHero from '@/components/Effects/LightBeamHero';
import { RESUME_PDF_PATH } from '@/data/conversion';
import profile from '@/data/profile.json';
export default function Hero({
  workHref = '#selected-work',
}: {
  workHref?: string;
} = {}) {
  return (
    <LightBeamHero
      id="intro"
      labelId="home-headline"
      aside={
        <>
          <div>
            <h2>Startup operations</h2>
            <p>
              Structured application pipelines, evaluation inputs and review
              preparation.
            </p>
            <Link href="/case-studies/startup-kpi-dashboard/">
              Explore the workflow
            </Link>
          </div>
          <div>
            <h2>Evidence before outcomes</h2>
            <p>
              Impact reporting and public research, with scope and limitations
              kept visible.
            </p>
            <Link href="/case-studies/programme-impact-reporting/">
              Read the work summary
            </Link>
          </div>
        </>
      }
    >
      <p className="beam-kicker">{profile.name} · Chennai, India</p>
      <h1 id="home-headline">Find clarity in startup data.</h1>
      <p>
        I turn startup pipeline and programme data into clearer decisions
        through dashboards, evaluation workflows and impact reporting.
      </p>
      <div className="beam-actions">
        <Link className="beam-action" href={workHref}>
          Explore selected work
        </Link>
        <Link
          className="beam-action beam-action-secondary"
          href={RESUME_PDF_PATH}
          download
          prefetch={false}
        >
          Download resume
        </Link>
      </div>
      <p>
        {profile.role}
        <br />
        {profile.employer}
      </p>
    </LightBeamHero>
  );
}
