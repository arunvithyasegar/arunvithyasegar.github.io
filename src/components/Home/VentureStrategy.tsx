import Link from 'next/link';

const capabilities = [
  {
    id: 'market',
    label: 'Market discovery',
    title: 'Find the right market',
    description:
      'Size TAM, SAM and SOM, identify target customer segments, assess competing offers and use Blue Ocean Strategy to explore unmet demand.',
    href: '/services/',
  },
  {
    id: 'growth',
    label: 'Product and growth',
    title: 'Build a growth strategy',
    description:
      'Test product-market fit, design pricing and offers, plan go-to-market channels, and track customer acquisition, retention and unit economics.',
    href: '/services/growth-revenue-metrics/',
  },
  {
    id: 'pilots',
    label: 'Venture execution',
    title: 'Turn learning into pilots',
    description:
      'Structure initial pilots, evaluate market and investment evidence, use portfolio benchmarking and translate strategic and management consulting questions into milestones.',
    href: '/startup-ecosystem/pilot-to-purchase/',
  },
];

export default function VentureStrategy() {
  return (
    <section
      id="venture-strategy"
      className="home-section"
      aria-labelledby="venture-strategy-title"
    >
      <div className="home-heading">
        <h2 id="venture-strategy-title">Venture strategy</h2>
        <Link href="/services/">
          All expertise <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="home-stories">
        {capabilities.map((item, index) => (
          <Link
            key={item.id}
            href={item.href}
            aria-labelledby={`venture-${item.id}-title`}
          >
            <div className="story-label">
              <span aria-hidden="true">0{index + 1}</span> {item.label}
              <span className="diagonal-arrow" aria-hidden="true">
                →
              </span>
            </div>
            <h3 id={`venture-${item.id}-title`}>{item.title}</h3>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
