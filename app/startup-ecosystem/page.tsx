import Link from 'next/link';
import ProfessionalWork from '@/components/Home/ProfessionalWork';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { founderNoteCount } from '@/data/founder-resources';
import { careerInterests, regionalInterest } from '@/data/professional';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';
import { sectionPageNodes, webPageNode } from '@/lib/schema';

const title = 'Tamil Nadu startup ecosystem and founder resources';
const description =
  'Find Tamil Nadu startup incubators, StartupTN resources and founder networks. Use Arun Vithyasegar’s practical guides to plan your next startup milestone.';
export const metadata = createPageMetadata({
  title,
  description,
  path: '/startup-ecosystem/',
});
export default function Page() {
  return (
    <PageWrapper trail={`/startup-ecosystem/`}>
      <SchemaGraph
        nodes={sectionPageNodes(
          webPageNode,
          '/startup-ecosystem/',
          title,
          description,
        )}
      />
      <div className="consulting-page">
        <header className="consulting-intro">
          <p className="eyebrow">
            Founder intelligence · Tamil Nadu &amp; India
          </p>
          <h1 className="page-title">
            Tamil Nadu startup resources for founders
          </h1>
          <p className="page-subtitle">
            Check your application, compare incubators and plan a pilot with a
            potential customer.
          </p>
          <div className="expertise-actions">
            <Link
              className="button"
              href="/startup-ecosystem/founder-resources/"
            >
              Browse {founderNoteCount} founder notes →
            </Link>
            <Link
              className="button button-secondary"
              href="/startup-ecosystem/india-incubator-checklist/"
            >
              Compare incubators
            </Link>
          </div>
        </header>
        <section
          className="consulting-section founder-pathways"
          aria-labelledby="pathways-title"
        >
          <p className="eyebrow">Choose a starting point</p>
          <h2 id="pathways-title">What are you working on?</h2>
          <div className="service-grid engagement-grid">
            <article className="service-card">
              <p className="eyebrow">01 · Start</p>
              <h3>Validate an idea</h3>
              <p>
                Choose your problem, speak to users and find the right support.
              </p>
              <Link href="/startup-ecosystem/founder-resources/#direction">
                Idea and market strategy →
              </Link>
              <Link href="/startup-ecosystem/india-incubator-checklist/">
                Incubator checklist →
              </Link>
              <Link href="/startup-ecosystem/incubator-application-readiness/">
                Prepare an incubation application →
              </Link>
              <a href="#tamil-nadu-founders">Tamil Nadu resources →</a>
            </article>
            <article className="service-card">
              <p className="eyebrow">02 · Build</p>
              <h3>Find your first customer</h3>
              <p>
                Turn an experiment into a product, pilot or customer commitment.
              </p>
              <Link href="/startup-ecosystem/founder-resources/#product">
                Product &amp; customer discovery →
              </Link>
              <Link href="/startup-ecosystem/pilot-to-purchase/">
                Pilot-to-Purchase Checklist →
              </Link>
              <Link href="/startup-ecosystem/founder-resources/#launch">
                Go-to-market and sales →
              </Link>
            </article>
            <article className="service-card">
              <p className="eyebrow">03 · Grow</p>
              <h3>Build an investable business</h3>
              <p>
                Connect traction, pricing, cash and KPIs to your next milestone.
              </p>
              <Link href="/startup-ecosystem/founder-resources/#growth">
                Pricing and growth →
              </Link>
              <Link href="/writing/a-board-ready-arr-and-kpi-dashboard/">
                ARR and KPI guide →
              </Link>
              <Link href="/writing/a-pitch-deck-is-a-chain-of-evidence/">
                Pitch evidence checklist →
              </Link>
            </article>
          </div>
        </section>
        <p className="eyebrow">
          Curated by {profile.name} ({profile.displayName}) · {profile.role} at{' '}
          {profile.employer}, Chennai, India.
        </p>
        <p>
          I help review pitch decks, track application deadlines and check the
          results founders report after a programme.
        </p>
        <p>
          This is a personal professional portfolio. For incubation applications
          and official announcements, visit{' '}
          <a href="https://annaincubator.org/">
            Anna Incubator’s official website
          </a>
          .
        </p>
        <nav
          className="expertise-jumps"
          aria-label="Startup ecosystem sections"
        >
          <a href="#selected-work">Selected work</a>
          <Link href="/startup-ecosystem/founder-resources/">
            Founder resource library
          </Link>
          <a href="#founder-learning">Founder learning guide</a>
          <a href="#tamil-nadu-founders">Tamil Nadu founder resources</a>
          <a href="#regional-focus">Regional focus</a>
        </nav>
        <section
          className="consulting-section"
          aria-labelledby="incubator-guide-link"
        >
          <h2 id="incubator-guide-link">
            Choosing a startup incubator in India
          </h2>
          <p>
            Before applying, compare the support you need, programme terms,
            technical facilities and the evidence required for your next
            milestone. I’ve put together a practical checklist for founders in
            India, including official resources in Tamil Nadu.
          </p>
          <Link
            className="button button-secondary"
            href="/startup-ecosystem/india-incubator-checklist/"
          >
            Read the founder checklist →
          </Link>
        </section>
        <section
          id="tamil-nadu-founders"
          className="consulting-section"
          aria-labelledby="tamil-nadu-founders-title"
        >
          <h2 id="tamil-nadu-founders-title">
            Tamil Nadu startups and founder networks
          </h2>
          <p>
            Starting up in Tamil Nadu? Use this personal resource hub to plan
            your first tests, find an incubator and discover platforms for
            founders. The following official resources are a starting point, not
            a promise of admission, funding or introductions.
          </p>
          <ul className="advisory-list">
            <li>
              <h3>StartupTN and regional support</h3>
              <p>
                <a href="https://www.startuptn.in/">StartupTN</a> is the state
                nodal agency for startups and innovation. Explore its regional
                hubs and programmes, and use{' '}
                <a href="https://catalyst.startuptn.in/">StartupTN Catalyst</a>{' '}
                to discover incubators across Tamil Nadu. Check each centre’s
                sector focus, eligibility and current application process.
              </p>
            </li>
            <li>
              <h3>Founder networks and startup platforms</h3>
              <p>
                Explore{' '}
                <a href="https://www.startupindia.gov.in/bhaskar/home">
                  BHASKAR
                </a>{' '}
                for a national ecosystem network connecting founders, mentors,
                investors and other stakeholders. For startup recognition,
                consult the{' '}
                <a href="https://www.startupindia.gov.in/">
                  official Startup India portal
                </a>
                . Before joining a network, decide which specific customer,
                mentor or technical collaborator you need to reach.
              </p>
            </li>
            <li>
              <h3>Startup blogs and practical founder tools</h3>
              <p>
                Start with the{' '}
                <Link href="/writing/">startup and analytics blog</Link>, then
                use the{' '}
                <Link href="/startup-ecosystem/india-incubator-checklist/">
                  incubator comparison checklist
                </Link>{' '}
                and the{' '}
                <Link href="/startup-ecosystem/pilot-to-purchase/">
                  Pilot-to-Purchase Checklist
                </Link>
                . Connect each reading to your next experiment or customer
                conversation rather than collecting resources without action.
              </p>
            </li>
          </ul>
          <h3>Start your local search in three steps</h3>
          <ol className="advisory-list advisory-list--ordered">
            <li>
              <h4>Identify the support you need</h4>
              <p>
                Choose one milestone, such as a prototype test, first customer
                or regulatory review. Note whether you need a lab, a specialist
                mentor or an enterprise design partner.
              </p>
            </li>
            <li>
              <h4>Shortlist programmes near you</h4>
              <p>
                Use StartupTN and Catalyst to find candidates. For a Chennai
                option, read{' '}
                <a href="https://annaincubator.org/incubation/">
                  Anna Incubator’s official incubation page
                </a>
                . Confirm actual access, eligibility, costs and current intake.
              </p>
            </li>
            <li>
              <h4>Prepare before you apply</h4>
              <p>
                Compare your shortlist with the{' '}
                <Link href="/startup-ecosystem/india-incubator-checklist/">
                  incubator comparison worksheet
                </Link>{' '}
                and assemble an{' '}
                <Link href="/startup-ecosystem/incubator-application-readiness/">
                  application evidence pack
                </Link>
                . Set a review date rather than waiting indefinitely for a
                response.
              </p>
            </li>
          </ol>
          <p>
            This is an independent educational resource by Arun Vithyasegar. It
            does not operate StartupTN or an official founders network. Verify
            programme details directly with the organisation.
          </p>
        </section>
        <section
          className="consulting-section"
          aria-labelledby="founder-library"
        >
          <h2 id="founder-library">Founder strategy library</h2>
          <p>
            Explore YC Startup School notes by topic, Stanford’s First 100 Days
            lectures and practical exercises for each startup decision.
          </p>
          <Link
            className="button button-secondary"
            href="/startup-ecosystem/founder-resources/"
          >
            Explore founder resources →
          </Link>
          <p>
            Explore{' '}
            <Link href="/startup-ecosystem/founder-resources/#hacker-news-insights">
              Hacker News startup and technology signals
            </Link>{' '}
            to discover discussions and products worth investigating.
          </p>
        </section>
        <section
          id="founder-learning"
          className="consulting-section founder-guide"
          aria-labelledby="founder-learning-title"
        >
          <p className="eyebrow">
            Personal working guide · Founders &amp; students
          </p>
          <h2 id="founder-learning-title">
            Learn by testing the next decision
          </h2>
          <p>
            I find startup learning most useful when it produces something you
            can examine: a customer observation, a tested assumption or a
            clearer decision. This is my suggested learning pathway, not a fixed
            roadmap. Start with the question that is most uncertain and revisit
            earlier steps as the evidence changes.
          </p>
          <ol className="advisory-list advisory-list--ordered">
            <li>
              <h3>Understand the problem</h3>
              <p>
                Choose a specific user and situation. Ask about their last real
                experience, current workaround and what it costs them. Output: a
                problem brief separating observations from assumptions.
              </p>
            </li>
            <li>
              <h3>Test the riskiest assumption</h3>
              <p>
                Identify what would make the idea fail. Set a decision threshold
                before running a small, ethical experiment. Output: an
                experiment log recording the hypothesis, evidence, limits and
                next decision.
              </p>
            </li>
            <li>
              <h3>Make the value tangible</h3>
              <p>
                Use a sketch, demonstration or simple prototype to observe how
                people respond. Distinguish polite interest from a concrete
                commitment. Output: a prototype learning brief and changes to
                test.
              </p>
            </li>
            <li>
              <h3>Connect acquisition to continued value</h3>
              <p>
                Identify how the first users find you, what useful action they
                complete and why they return. Output: a funnel and cohort
                measurement plan, with definitions appropriate to the business.
              </p>
              <p>
                <Link href="/writing/retention-starts-with-a-clear-customer-action/">
                  Read my retention framework →
                </Link>
              </p>
            </li>
            <li>
              <h3>Build an evidence-led operating story</h3>
              <p>
                Connect revenue assumptions, cash needs and progress indicators
                to decisions. Use ARR only where recurring revenue makes it
                meaningful. Output: a KPI dictionary and a pitch evidence
                checklist, with missing evidence kept visible.
              </p>
              <p>
                <Link href="/writing/a-board-ready-arr-and-kpi-dashboard/">
                  Explore ARR and board KPIs →
                </Link>{' '}
                ·{' '}
                <Link href="/writing/a-pitch-deck-is-a-chain-of-evidence/">
                  Build the pitch evidence chain →
                </Link>
              </p>
            </li>
            <li>
              <h3>Review progress with other people</h3>
              <p>
                Bring one specific question and supporting evidence to a mentor
                conversation or peer review. Agree the next test rather than
                collecting general advice. Output: a short decision record with
                an owner, review date and unresolved questions.
              </p>
            </li>
          </ol>
          <p>
            Running a B2B trial? Use{' '}
            <Link href="/startup-ecosystem/pilot-to-purchase/">
              the printable Pilot-to-Purchase Checklist
            </Link>
            .
          </p>
          <h3>A simple working note</h3>
          <p>
            Use these prompts in your own document: Who is the user? What did I
            observe? What am I assuming? What will I test? What result would
            change my decision? What happened? What will I do next?
          </p>
          <h3>External reference: Stanford Launchpad</h3>
          <p>
            The Launchpad material shared with me includes the blog titles
            “There is NO roadmap” and “Stop looking for THE Idea”, alongside
            opportunities for office-hour discussions, founder showcases and
            startup apprenticeships. These are useful prompts for thinking about
            learning through action; the pathway above is my own formulation,
            not a summary of Launchpad’s curriculum.
          </p>
          <p>
            Explore{' '}
            <a href="https://www.launchpad.stanford.edu/resources">
              Launchpad resources
            </a>{' '}
            and the{' '}
            <a href="https://www.launchpad.stanford.edu/curriculum">
              Launchpad curriculum
            </a>{' '}
            on the original site. Check current eligibility, dates and access
            directly with the organisers before planning participation.
          </p>
          <p>
            Source: Launchpad website excerpts supplied on 10 December 2026. I
            have not independently verified the full linked resource library.
            This personal guide is not affiliated with or endorsed by Stanford
            University or Launchpad and does not represent course completion. It
            is not an official Anna Incubator programme or event listing.
          </p>
          <p>
            Working through a similar question? I’m happy to exchange ideas.{' '}
            <Link href="/contact/">Get in touch →</Link>
          </p>
        </section>
        <ProfessionalWork />
        <section id="regional-focus" className="consulting-section">
          <h2>Regional focus and interests</h2>
          <p>{careerInterests}</p>
          <p>{regionalInterest}</p>
          <Link href="/resume/">View my experience →</Link>
        </section>
      </div>
    </PageWrapper>
  );
}
