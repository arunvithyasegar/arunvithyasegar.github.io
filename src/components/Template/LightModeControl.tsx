'use client';

import { type CSSProperties, type PointerEvent, useRef, useState } from 'react';

import {
  applyLightMode,
  cordPull,
  LIGHT_MODES,
  type LightMode,
  nextLightMode,
  readLightMode,
  releaseSwitch,
} from '@/lib/light-modes';

const details = {
  night: {
    name: 'Night',
    time: '23:40',
    span: '22:00 – 05:00',
    glow: '12%',
    warm: '2200 K',
    symbol: '☾',
  },
  dawn: {
    name: 'Dawn',
    time: '06:10',
    span: '05:00 – 08:00',
    glow: '46%',
    warm: '3400 K',
    symbol: '◒',
  },
  day: {
    name: 'Day',
    time: '12:30',
    span: '08:00 – 18:00',
    glow: '100%',
    warm: '5600 K',
    symbol: '☀',
  },
  dusk: {
    name: 'Dusk',
    time: '19:45',
    span: '18:00 – 22:00',
    glow: '38%',
    warm: '2700 K',
    symbol: '◓',
  },
} satisfies Record<
  LightMode,
  {
    name: string;
    time: string;
    span: string;
    glow: string;
    warm: string;
    symbol: string;
  }
>;

export default function LightModeControl() {
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ id: number; y: number; distance: number } | null>(null);
  const [mode, setMode] = useState<LightMode>('night');
  const [pull, setPull] = useState(0);
  const [previous, setPrevious] = useState<LightMode>('night');
  const [transition, setTransition] = useState(0);
  const info = details[mode];

  function open() {
    const current =
      readLightMode() ??
      (document.documentElement.dataset.theme === 'dark' ? 'night' : 'day');
    setMode(current);
    setPrevious(current);
    setTransition(0);
    dialog.current?.showModal();
  }

  function choose(next: LightMode) {
    if (next === mode) {
      applyLightMode(next);
      return;
    }
    setPrevious(mode);
    setMode(next);
    setTransition((value) => value + 1);
    applyLightMode(next);
  }

  function down(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || drag.current) return;
    drag.current = { id: event.pointerId, y: event.clientY, distance: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id !== event.pointerId) return;
    const distance = Math.max(0, event.clientY - drag.current.y);
    drag.current.distance = distance;
    setPull(cordPull(distance));
  }

  function finish(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    if (drag.current?.id !== event.pointerId) return;
    const distance = drag.current.distance;
    drag.current = null;
    setPull(0);
    if (!cancelled && releaseSwitch(distance)) choose(nextLightMode(mode));
  }

  return (
    <>
      <button type="button" className="pc-opener" onClick={open}>
        <span aria-hidden="true">✳</span> Choose light mode
      </button>
      <dialog
        ref={dialog}
        className="pc-dialog"
        aria-labelledby="pc-heading"
        onClose={() => {
          drag.current = null;
          setPull(0);
        }}
        onKeyDown={(event) => {
          if (event.ctrlKey || event.metaKey || event.altKey) return;
          const index = Number(event.key) - 1;
          if (/^[1-4]$/.test(event.key)) {
            event.preventDefault();
            choose(LIGHT_MODES[index]);
          } else if (
            ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(
              event.key,
            )
          ) {
            event.preventDefault();
            choose(
              nextLightMode(
                mode,
                event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1,
              ),
            );
          }
        }}
      >
        <div className="pc-stage" data-pc-mode={previous}>
          <div
            key={transition}
            className={transition ? 'pc-flood pc-animate' : 'pc-flood'}
            data-pc-mode={mode}
            aria-hidden="true"
          />
          <div className="pc-top" data-pc-mode={mode}>
            <p id="pc-heading">Appearance</p>
            <button
              type="button"
              className="pc-close"
              aria-label="Close appearance"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          <div
            className="pc-rig"
            data-pc-mode={mode}
            data-pulling={pull > 0}
            style={{ '--pc-pull': `${pull}px` } as CSSProperties}
          >
            <span className="pc-string" aria-hidden="true" />
            <button
              type="button"
              className="pc-handle"
              data-armed={pull >= 64}
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={(event) => finish(event)}
              onPointerCancel={(event) => finish(event, true)}
              onLostPointerCapture={(event) => finish(event, true)}
              onClick={(event) => {
                if (event.detail === 0) choose(nextLightMode(mode));
              }}
              aria-label={`Pull cord: ${info.name}. Switch to ${details[nextLightMode(mode)].name}`}
            >
              <span aria-hidden="true">{info.symbol}</span>
            </button>
            {pull >= 64 && (
              <span className="pc-release">
                Release for {details[nextLightMode(mode)].name}
              </span>
            )}
          </div>
          <div className="pc-card" data-pc-mode={mode}>
            <div className="pc-caption">
              <span>Light</span>
              <span>{info.span}</span>
            </div>
            <h2 aria-live="polite">{info.name}</h2>
            <div className="pc-display" aria-hidden="true">
              <span>{info.symbol}</span>
              <b>{info.time}</b>
            </div>
            <div className="pc-panel">
              <div className="pc-readings">
                <span>
                  {info.glow}
                  <small>Glow</small>
                </span>
                <span>Pull the cord</span>
                <span>
                  {info.warm}
                  <small>Warmth</small>
                </span>
              </div>
              <div className="pc-swatches" role="group" aria-label="Light mode">
                {LIGHT_MODES.map((item) => (
                  <button
                    type="button"
                    key={item}
                    aria-pressed={item === mode}
                    onClick={() => choose(item)}
                    aria-label={details[item].name}
                  >
                    <span aria-hidden="true">{details[item].symbol}</span>
                    <small>{details[item].name}</small>
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Next light mode"
                  className="pc-next"
                  onClick={() => choose(nextLightMode(mode))}
                >
                  →
                </button>
              </div>
            </div>
          </div>
          <p className="pc-hint">
            Pull, tap, or select a mode. Your choice applies to this site. Use ↑
            ↓ or 1–4 while here.
          </p>
        </div>
      </dialog>
    </>
  );
}
