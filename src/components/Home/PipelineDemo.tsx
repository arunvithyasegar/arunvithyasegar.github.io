'use client';

import { useId, useState } from 'react';
import { dates, type Metric, metrics } from './pipeline';

function Trend({ metric }: { metric: Metric }) {
  const { history, rows, label } = metrics[metric];
  const values = [...history, rows.length];
  const step = Math.ceil(Math.max(...values) / 3);
  const last = values.length - 1;
  const [cursor, setCursor] = useState<number | null>(null);
  const index = cursor ?? last;
  // Each page has one pipeline. Keep the gradient reference stable across routes.
  const id = 'application-trend-shading';
  const y = (value: number) => 3 * step - value;
  // Horizontal tangents at the samples keep the curve inside the real range.
  const line = values
    .map((v, i) =>
      i === 0
        ? `M0 ${y(v)}`
        : `C${i * 10 - 5} ${y(values[i - 1])} ${i * 10 - 5} ${y(v)} ${i * 10} ${y(v)}`,
    )
    .join('');
  const readout = `${dates[index]} · ${values[index]} ${label.toLowerCase()}`;
  return (
    <div className="trend">
      <div className="trend-plot">
        {[3, 2, 1, 0].map((tick) => (
          <div
            className="trend-grid"
            key={tick}
            style={{ bottom: `${(tick / 3) * 100}%` }}
          >
            <span>{tick * step}</span>
          </div>
        ))}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${last * 10} ${3 * step}`}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".24" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".015" />
            </linearGradient>
          </defs>
          <path d={`${line}V${3 * step}H0Z`} fill={`url(#${id})`} />
          <path
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          className="trend-marker"
          style={{
            left: `${(100 * index) / last}%`,
            bottom: `${(100 * values[index]) / (step * 3)}%`,
          }}
        />
        {cursor !== null && (
          <span
            className="trend-label"
            aria-hidden="true"
            style={{
              left: `clamp(4.5rem, ${(100 * index) / last}%, 100% - 4.5rem)`,
              top: values[index] > step * 1.5 ? '65%' : '8%',
            }}
          >
            {readout}
          </span>
        )}
        <input
          type="range"
          min="0"
          max={last}
          value={index}
          aria-label={`Weekly applications · ${label}`}
          aria-valuetext={readout}
          onPointerMove={(event) => {
            if (event.pointerType === 'mouse') {
              const rect = event.currentTarget.getBoundingClientRect();
              setCursor(
                Math.min(
                  last,
                  Math.max(
                    0,
                    Math.round(
                      ((event.clientX - rect.left) / rect.width) * last,
                    ),
                  ),
                ),
              );
            }
          }}
          onPointerLeave={(event) => {
            if (
              event.pointerType === 'mouse' &&
              !event.currentTarget.matches(':focus-visible')
            )
              setCursor(null);
          }}
          onFocus={() => setCursor(index)}
          onBlur={() => setCursor(null)}
          onChange={(event) => setCursor(Number(event.currentTarget.value))}
        />
      </div>
      <div className="trend-dates" aria-hidden="true">
        {dates
          .filter((_, i) => i % 3 === 0)
          .map((date) => (
            <span key={date}>{date}</span>
          ))}
      </div>
    </div>
  );
}

function ReviewQueue({ metric }: { metric: Metric }) {
  const { rows, label } = metrics[metric];
  return (
    <div
      className="review-queue"
      role="region"
      aria-label={`${label} applications on 27 July`}
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            <th>Startup</th>
            <th>Owner</th>
            <th>Deadline</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, action, owner, days }) => (
            <tr key={name}>
              <th scope="row">
                {name}
                <small>{action}</small>
              </th>
              <td>{owner}</td>
              <td data-late={days < 0}>
                {days < 0
                  ? `${-days}d late`
                  : days === 0
                    ? 'Today'
                    : `In ${days}d`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PipelineDemo() {
  const [metric, select] = useState<Metric>('open');
  const [queue, showQueue] = useState(false);
  const heading = useId();
  return (
    <section
      className="pipeline"
      aria-labelledby={heading}
      data-metric={metric}
    >
      <div className="pipeline-title">
        <h2 id={heading}>
          <span className="pipeline-symbol" aria-hidden="true" />
          Application pipeline
        </h2>
        <span>Sample data</span>
      </div>
      <div
        className="pipeline-metrics"
        role="group"
        aria-label="Filter applications"
      >
        {(Object.keys(metrics) as Metric[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={metric === key}
            data-metric={key}
            onClick={() => select(key)}
          >
            <span>{metrics[key].label}</span>{' '}
            <strong>{metrics[key].rows.length}</strong>
          </button>
        ))}
      </div>
      {queue ? (
        <ReviewQueue key={metric} metric={metric} />
      ) : (
        <Trend metric={metric} />
      )}
      <div className="pipeline-bottom">
        <span aria-live="polite">
          {queue
            ? `${metrics[metric].rows.length} applications · 27 Jul`
            : '30-day review window'}
        </span>
        <button type="button" onClick={() => showQueue(!queue)}>
          {queue ? 'View trend' : 'View queue'}{' '}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
