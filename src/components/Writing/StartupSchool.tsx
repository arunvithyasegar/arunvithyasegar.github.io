'use client';

import { useState } from 'react';
import lectures from '@/data/startupSchool.json';

function seconds(time: string) {
  const [minutes, rest] = time.split(':').map(Number);
  return Number(minutes) * 60 + Number(rest);
}

export default function StartupSchool() {
  const [active, setActive] = useState<{ id: string; time: string } | null>(
    null,
  );
  return (
    <section className="lectures" aria-label="Startup School lectures">
      <p>
        Choose a lecture to watch here. Enter minutes and seconds to skip ahead.
        Lectures 1 and 10 also have chapter links from my notes.
      </p>
      {lectures.map(({ id, title, chapters }) => {
        const current = active?.id === id ? active.time : null;
        const watch = (time: string) => setActive({ id, time });
        return (
          <details
            key={id}
            onToggle={(event) => {
              if (!event.currentTarget.open && current) setActive(null);
            }}
          >
            <summary>{title}</summary>
            {current && (
              <iframe
                key={current}
                title={title}
                src={`https://www.youtube-nocookie.com/embed/${id}?start=${seconds(current)}&autoplay=1`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                watch(String(new FormData(event.currentTarget).get('time')));
              }}
            >
              <label>
                Start at{' '}
                <input
                  key={current}
                  defaultValue={current ?? '00:00'}
                  name="time"
                  pattern="[0-9]{1,3}:[0-5][0-9]"
                  title="Enter minutes and seconds, e.g. 04:30"
                  required
                  size={6}
                />
              </label>
              <button type="submit">▶ Play</button>
              <a
                href={`https://www.youtube.com/watch?v=${id}&t=${seconds(current ?? '00:00')}s`}
              >
                Open on YouTube
              </a>
            </form>
            {chapters.map(({ time, label }) => (
              <button
                key={time}
                type="button"
                className="chapter"
                aria-pressed={time === current}
                onClick={() => watch(time)}
              >
                <strong>{time}</strong> {label}
              </button>
            ))}
          </details>
        );
      })}
    </section>
  );
}
