import Link from 'next/link';

const research = [
  {
    slug: 'un-trade',
    label: 'Market prioritisation · UN Comtrade',
    title: 'Where should exporters explore demand?',
    decision:
      'India’s electrical machinery exports rose sharply after 2020. I compared that trend with exports from Armenia and Bosnia and Herzegovina.',
    evidence: 'HS 85 exports, 2016–2024.',
    limit: 'Trade history alone cannot predict demand.',
    action: 'Explore trade intelligence',
  },
  {
    slug: 'news-sentiment',
    label: 'Market signals · Media analysis',
    title: 'Which coverage deserves a closer look?',
    decision:
      'TextBlob labelled 14 of 20 headlines neutral. I’d read the other six first to check what the model picked up before making a communications decision.',
    evidence: 'News API sample.',
    limit: 'This small sample cannot establish customer intent.',
    action: 'Explore media intelligence',
  },
];

export default function FeaturedWork() {
  return (
    <section
      id="public-projects"
      className="home-section"
      aria-labelledby="public-work"
    >
      <div className="home-heading">
        <h2 id="public-work">Market intelligence &amp; research</h2>
        <Link href="/projects/#projects-selected">
          All research <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="home-projects">
        {research.map((item) => (
          <article key={item.slug}>
            <span className="story-label">{item.label}</span>
            <h3>{item.title}</h3>
            <p>{item.decision}</p>
            <p>
              <strong>{item.evidence}</strong> {item.limit}
            </p>
            <div className="home-links">
              <Link href={`/projects/${item.slug}/`}>
                {item.action} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
