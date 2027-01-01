import Link from 'next/link';
import { venturePeriod, ventureWork } from '@/data/ventureWork';

export default function ProfessionalWork() {
  return (
    <section
      id="selected-work"
      className="work-section"
      aria-labelledby="professional-work"
    >
      <header className="section-header">
        <h2 id="professional-work" className="section-heading">
          My role at Anna Incubator
        </h2>
        <p className="section-header-meta">{venturePeriod}</p>
      </header>
      <ul className="work-stories">
        {ventureWork.map((item) => (
          <li key={item.id}>
            <Link href={`/projects/#${item.id}`}>
              <span className="work-caption">{item.status}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
