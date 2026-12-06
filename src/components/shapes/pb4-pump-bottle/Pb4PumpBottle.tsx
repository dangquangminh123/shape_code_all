'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { pb4Steps, type Pb4Step } from './pb4-pump-bottle.config';
import './pb4-pump-bottle.css';

type Pb4Style = CSSProperties & { [key: `--pb4-${string}`]: string };
function stepStyle(step: Pb4Step): Pb4Style {
  return { '--pb4-color': step.color, '--pb4-light': step.light, '--pb4-shade': step.shade, '--pb4-ink': step.ink };
}

const sprayDroplets = [
  [7, -1, 1.05], [13, 3, .8], [19, -5, 1.2], [23, 1, .8], [28, 8, 1.4],
  [34, -10, 1], [39, -2, 1.7], [43, 13, 1], [50, 5, .8], [54, -14, 1.3],
  [63, -6, 1.6], [71, 16, .9], [75, -18, 1.4], [82, 5, 1.25], [90, -9, .9],
  [98, 21, 1.15], [105, -22, 1.5], [115, 10, 1], [128, -6, 1.3], [138, 17, .75],
];

function SprayMist({ onFinish }: { onFinish: () => void }) {
  return (
    <svg className="pb4-spray" viewBox="0 -42 160 84" focusable="false">
      <g className="pb4-spray__mist" onAnimationEnd={onFinish}>
        <ellipse cx="28" cy="0" rx="26" ry="4.5" />
        <ellipse cx="57" cy="-1" rx="36" ry="10" />
        <ellipse cx="91" cy="1" rx="41" ry="16" />
      </g>
      <g className="pb4-spray__droplets">
        {sprayDroplets.map(([x, y, radius]) => <circle key={x} cx={x} cy={y} r={radius} />)}
      </g>
    </svg>
  );
}

export default function Pb4PumpBottle() {
  const [selected, setSelected] = useState<number | null>(null);
  const [spraying, setSpraying] = useState(false);
  const sprayStatus = useRef({ active: false, hasSprayed: false });
  const cap = useRef<HTMLSpanElement>(null);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const spray = useCallback(() => {
    if (sprayStatus.current.active) return;
    sprayStatus.current = { active: true, hasSprayed: true };
    setSpraying(true);
  }, []);

  const finishSpray = useCallback(() => {
    sprayStatus.current.active = false;
    setSpraying(false);
  }, []);

  useEffect(() => {
    if (!spraying) return;
    // The mist normally unlocks on animationend. Recover if its animation is canceled.
    const timer = window.setTimeout(finishSpray, 1150);
    return () => window.clearTimeout(timer);
  }, [spraying, finishSpray]);

  useEffect(() => {
    const nozzle = cap.current;
    if (!nozzle || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (!sprayStatus.current.hasSprayed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        spray();
      }
    }, { threshold: 0.5 });
    observer.observe(nozzle);
    return () => observer.disconnect();
  }, [spray]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowDown' ? (index + 1) % pb4Steps.length
      : event.key === 'ArrowUp' ? (index + pb4Steps.length - 1) % pb4Steps.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? pb4Steps.length - 1 : null;
    if (next !== null) {
      event.preventDefault();
      refs.current[next]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setSelected(null);
    }
  }

  return (
    <section className="pb4-module" aria-label="Bốn bước chăm sóc làn da">
      <div className="pb4-artwork">
        <span className="pb4-shadow" aria-hidden="true" />
        <button type="button" className="pb4-spray-control" aria-label="Phun sương từ chai"
          aria-disabled={spraying} onClick={spray}>
          <span className="pb4-body" aria-hidden="true">
            {pb4Steps.map((step, index) => (
              <span key={step.title} className={`pb4-band pb4-band--${index + 1}${selected === index ? ' is-selected' : ''}`} style={stepStyle(step)} />
            ))}
          </span>
          <span ref={cap} className="pb4-cap" aria-hidden="true">
            <span className={`pb4-cap__motion${spraying ? ' is-spraying' : ''}`}>
              <span className="pb4-cap__shape"><span /><span /></span>
              {spraying && <SprayMist onFinish={finishSpray} />}
            </span>
          </span>
        </button>
        <svg className="pb4-arc" viewBox="0 0 525 350" aria-hidden="true" focusable="false">
          <path d="M244 115 C296 155 307 229 264 283" />
        </svg>
        <ol className="pb4-steps" aria-label="Quy trình chăm sóc da">
          {pb4Steps.map((step, index) => {
            const Icon = step.icon;
            const number = String(index + 1).padStart(2, '0');
            return (
              <li key={step.title} className={`pb4-step pb4-step--${index + 1}${selected === index ? ' is-selected' : ''}`} style={stepStyle(step)}>
                <button
                  type="button"
                  className="pb4-control"
                  aria-label={`Bước ${number}. ${step.title}: ${step.description}`}
                  aria-pressed={selected === index}
                  onClick={event => {
                    setSelected(current => current === index ? null : index);
                    if (event.target instanceof Element && event.target.closest('.pb4-label')) spray();
                  }}
                  onKeyDown={event => handleKeyDown(event, index)}
                  ref={node => { refs.current[index] = node; }}
                >
                  <span className="pb4-label" aria-hidden="true"><strong>{number}</strong><span>{step.title}</span></span>
                  <span className="pb4-dot" aria-hidden="true" />
                  <span className="pb4-caption" aria-hidden="true">
                    <span className="pb4-caption__icon"><Icon /></span>
                    <span className="pb4-caption__description">{step.description}</span>
                    <span className="pb4-caption__summary">{step.summary}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
