'use client';

import { useEffect, useRef, useState } from 'react';
import type courseLectures from '@/data/startupSchool.json';

const groups = [
  { name: 'From idea to launch', start: 0, end: 5 },
  { name: 'Pricing and growth', start: 5, end: 9 },
  { name: 'Funding and ownership', start: 9, end: 11 },
  { name: 'Working together and leading', start: 11, end: 17 },
  { name: 'Application and closing talks', start: 17, end: 19 },
];
const storageKey = 'yc-completed-v1';
type Lesson = (typeof courseLectures)[number];

function Session({
  lesson,
  number,
  done,
  toggle,
  playing,
  play,
  stop,
}: {
  lesson: Lesson;
  number: number;
  done: boolean;
  toggle: () => void;
  playing: boolean;
  play: () => void;
  stop: () => void;
}) {
  const { title, id, chapters, notes, exercise } = lesson;
  const [time, setTime] = useState('00:00');
  const [start, setStart] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const valid = /^[0-9]{1,3}:[0-5][0-9]$/.test(time);
  function seconds(value: string) {
    const [m, s] = value.split(':').map(Number);
    return Number(m) * 60 + Number(s);
  }
  function watch(value: string) {
    setTime(value);
    setStart(seconds(value));
    setAttempt((n) => n + 1);
    play();
  }
  useEffect(() => {
    if (playing && attempt)
      frame.current?.scrollIntoView?.({ block: 'nearest' });
  }, [playing, attempt]);
  return (
    <details
      onToggle={(e) => {
        if (!e.currentTarget.open && playing) stop();
      }}
    >
      <summary>
        <span className="lesson-index">{String(number).padStart(2, '0')}</span>
        <span>{title}</span>
        {done && (
          <span aria-label="Completed" className="lesson-check">
            ✓
          </span>
        )}
      </summary>
      <div className="lesson-body">
        <p>
          <strong>Try this. </strong>
          {exercise}
        </p>
        {playing && (
          <iframe
            ref={frame}
            key={attempt}
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${id}?start=${start}&autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) watch(time);
          }}
        >
          <label>
            Start at{' '}
            <input
              name="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              onFocus={(e) => e.currentTarget.select()}
              pattern="[0-9]{1,3}:[0-5][0-9]"
              title="Minutes and seconds, e.g. 04:30"
              required
              size={6}
              maxLength={6}
            />
          </label>
          <button type="submit">
            {playing ? 'Replay from here' : 'Play lecture'}
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${id}&t=${valid ? seconds(time) : 0}s`}
            target="_blank"
            rel="noreferrer"
          >
            Open YouTube
          </a>
        </form>
        {!valid && (
          <p role="status">Enter minutes and seconds, for example 04:30.</p>
        )}
        {chapters.length > 0 && <h4>Chapters</h4>}
        {chapters.map(({ time: stamp, label }) => (
          <button
            key={stamp}
            type="button"
            className="chapter"
            aria-pressed={playing && start === seconds(stamp)}
            onClick={() => watch(stamp)}
          >
            <strong>{stamp}</strong>
            <span>{label}</span>
          </button>
        ))}
        <div className="lesson-footer">
          <a href={notes} target="_blank" rel="noreferrer">
            Read lecture notes
          </a>
          <label>
            <input type="checkbox" checked={done} onChange={toggle} /> Completed
          </label>
        </div>
      </div>
    </details>
  );
}

export default function StartupSchool({ lectures }: { lectures: Lesson[] }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('');
  const [completed, setCompleted] = useState<string[]>([]);
  const [persistent, setPersistent] = useState(true);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem(storageKey) ?? '[]',
      );
      if (Array.isArray(saved))
        setCompleted(
          lectures.filter((l) => saved.includes(l.id)).map((l) => l.id),
        );
    } catch {
      setPersistent(false);
    }
  }, [lectures]);
  function toggle(id: string) {
    const next = completed.includes(id)
      ? completed.filter((v) => v !== id)
      : [...completed, id];
    setCompleted(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setPersistent(false);
    }
  }
  const term = query.trim().toLowerCase();
  const results = groups.map(({ name, start, end }) => ({
    name,
    items: lectures
      .slice(start, end)
      .map((lesson, index) => ({ lesson, number: start + index + 1 }))
      .filter(({ lesson }) =>
        [
          name,
          lesson.title,
          lesson.exercise,
          ...lesson.chapters.map((c) => c.label),
        ]
          .join(' ')
          .toLowerCase()
          .includes(term),
      ),
  }));
  const count = results.reduce((sum, g) => sum + g.items.length, 0);
  return (
    <section className="lectures" aria-label="Startup School lectures">
      <div className="course-top">
        <h2>Course outline</h2>
        <a href="#reading-guide">Reading guide</a>
      </div>
      <div className="course-tools">
        <input
          type="search"
          aria-label="Search lectures and chapters"
          placeholder="Search lectures and chapters"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive('');
          }}
        />
        <div className="course-progress">
          <span>
            {completed.length} of {lectures.length} completed
          </span>
          <progress
            aria-label="Course completion"
            value={completed.length}
            max={lectures.length}
          />
          <small>
            {persistent
              ? 'Saved in this browser'
              : 'Progress lasts for this visit'}
          </small>
        </div>
      </div>
      {term && (
        <p role="status">
          {count === 0
            ? 'No matching lectures'
            : `${count} matching ${count === 1 ? 'session' : 'sessions'}`}{' '}
          <button type="button" onClick={() => setQuery('')}>
            Clear search
          </button>
        </p>
      )}
      {results.map(
        ({ name, items }) =>
          items.length > 0 && (
            <div key={name} className="course-group">
              <h3>{name}</h3>
              {items.map(({ lesson, number }) => (
                <Session
                  key={lesson.id}
                  lesson={lesson}
                  number={number}
                  done={completed.includes(lesson.id)}
                  toggle={() => toggle(lesson.id)}
                  playing={active === lesson.id}
                  play={() => setActive(lesson.id)}
                  stop={() => setActive('')}
                />
              ))}
            </div>
          ),
      )}
    </section>
  );
}
