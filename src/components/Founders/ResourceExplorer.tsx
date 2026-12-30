'use client';

import { useState } from 'react';
import { flushSync } from 'react-dom';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';

export default function ResourceExplorer() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('all');
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) =>
    terms.every((word) => text.toLowerCase().includes(word));
  const visible = founderTopics
    .filter((topic) => selected === 'all' || selected === topic.id)
    .map((topic) => ({
      ...topic,
      notes: matches(`${topic.title} ${topic.description} ${topic.exercise}`)
        ? topic.notes
        : topic.notes.filter((note) => matches(note.title)),
    }))
    .filter((topic) => topic.notes.length > 0);

  const shown = visible.reduce((total, topic) => total + topic.notes.length, 0);
  const reset = () => {
    setQuery('');
    setSelected('all');
  };

  return (
    <>
      <section
        className="consulting-section"
        aria-labelledby="venture-capital-ai"
      >
        <p className="eyebrow">Market intelligence · external reading</p>
        <h2 id="venture-capital-ai">Venture capital &amp; AI</h2>
        <ul className="service-grid founder-source-grid">
          <li className="service-card">
            <h3>
              <a
                href="https://tinyurl.com/AVCJAnuvratJain"
                target="_blank"
                rel="noreferrer"
              >
                AI consumes Asia’s VC industry
                <span aria-hidden="true"> ↗</span>
              </a>
            </h3>
            <p>
              AVCJ · 16 December 2026 · External PDF via Google Drive. Access
              may require sign-in or permission from the file owner.
            </p>
            <p>
              Founder prompt: What evidence of durable customer demand,
              defensibility and unit economics would strengthen your next
              investor conversation?
            </p>
            <a href="#capital" onClick={() => flushSync(reset)}>
              Explore capital strategy &amp; investor readiness
            </a>
          </li>
        </ul>
      </section>
      <section
        id="strategy-library"
        className="consulting-section"
        aria-labelledby="strategy-title"
      >
        <p className="eyebrow">Learn by decision</p>
        <h2 id="strategy-title">Explore the strategy library</h2>
        <p>
          Find a topic or search for a specific question. Each collection
          includes a practical next step.
        </p>
        <div className="founder-search">
          <div>
            <label htmlFor="founder-query">Search notes</label>
            <input
              id="founder-query"
              type="search"
              value={query}
              placeholder="Try pricing, MVP or equity"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="founder-topic">Strategy topic</label>
            <select
              id="founder-topic"
              value={selected}
              onChange={(event) => setSelected(event.target.value)}
            >
              <option value="all">All topics</option>
              {founderTopics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="founder-search-status">
          <p role="status">
            {shown} of {founderNoteCount} notes shown
          </p>
          {(query || selected !== 'all') && (
            <button
              type="button"
              className="button button-secondary"
              onClick={reset}
            >
              Clear filters
            </button>
          )}
        </div>
        <nav className="expertise-jumps" aria-label="Founder strategy topics">
          {founderTopics.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              onClick={() => flushSync(reset)}
            >
              {topic.title}
            </a>
          ))}
        </nav>
        {shown === 0 && (
          <p>No matching notes. Try another search or clear the filters.</p>
        )}
        <div className="service-grid founder-topic-grid">
          {visible.map((topic) => (
            <section
              key={topic.id}
              id={topic.id}
              className="service-card founder-topic-card"
              aria-labelledby={`${topic.id}-title`}
            >
              <p className="eyebrow">{topic.notes.length} linked notes</p>
              <h3 id={`${topic.id}-title`}>{topic.title}</h3>
              <p>{topic.description}</p>
              <ul className="founder-note-list">
                {topic.notes.map((note) => (
                  <li key={note.url}>
                    <a href={note.url} target="_blank" rel="noreferrer">
                      {note.title}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              <details className="founder-exercise">
                <summary>Put it into practice</summary>
                <p>{topic.exercise}</p>
              </details>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
