import Link from 'next/link';

const research = [
  {
    slug: 'un-trade',
    label: 'Market prioritisation · UN Comtrade',
    title: 'Where should exporters explore demand?',
    decision:
      'Compare India’s electrical machinery exports by country before choosing markets for deeper research.',
    evidence: 'Historical evidence: HS 85 trade data, 2016–2024.',
    limit: 'Export trends are a starting point, not a demand forecast.',
    action: 'Explore trade intelligence',
  },
  {
    slug: 'news-sentiment',
    label: 'Market signals · Media analysis',
    title: 'Which coverage deserves a closer look?',
    decision:
      'Use headline sentiment to identify topics for qualitative review before making a communications decision.',
    evidence: 'Saved example: 20 headlines classified with TextBlob.',
    limit: 'This small sample does not establish customer intent.',
    action: 'Explore media intelligence',
  },
];

export default function FeaturedWork() {
  return (
    <section
      id="public-projects"
      className="p-section"
      aria-labelledby="public-work"
    >
      <div className="section-header">
        <h2 className="section-heading" id="public-work">
          Market intelligence &amp; research
        </h2>
        <Link className="p-section-action" href="/projects/#projects-selected">
          All research <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="p-projects">
        {research.map((item) => (
          <article key={item.slug} className="p-project">
            <div className="p-project-body">
              <span className="p-tag">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.decision}</p>
              <p>
                <strong>{item.evidence}</strong> {item.limit}
              </p>
              <Link
                className="p-project-detail"
                href={`/projects/${item.slug}/`}
              >
                {item.action} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
