'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { FR4_SIZE, FR4_STEPS, type Fr4Step } from './fr4-scroll-ribbons.config';
import './fr4-scroll-ribbons.css';

type MotionStyle = CSSProperties & { '--fr4-delay'?: string; '--fr4-icon-delay'?: string };

function panelPath(step: Fr4Step): string {
  const y = step.bannerY;
  return step.side === 'left'
    ? 'M81 ' + y + ' H570 L551 ' + (y + 46) + ' L570 ' + (y + 92) + ' H81 Z'
    : 'M57 ' + y + ' H547 V' + (y + 92) + ' H57 L76 ' + (y + 46) + ' Z';
}

function rollPath(step: Fr4Step): string {
  const t = step.rollY;
  return step.side === 'left'
    ? 'M57 ' + (t + 22) + ' C57 ' + (t + 8) + ' 66 ' + t + ' 78 ' + t
      + ' C90 ' + t + ' 99 ' + (t + 9) + ' 99 ' + (t + 22)
      + ' V' + (t + 107) + ' C99 ' + (t + 121) + ' 90 ' + (t + 129)
      + ' 78 ' + (t + 129) + ' C65 ' + (t + 129) + ' 57 ' + (t + 120)
      + ' 57 ' + (t + 108) + ' Z'
    : 'M528 ' + (t + 22) + ' C528 ' + (t + 9) + ' 537 ' + t + ' 549 ' + t
      + ' C561 ' + t + ' 570 ' + (t + 9) + ' 570 ' + (t + 22)
      + ' V' + (t + 107) + ' C570 ' + (t + 121) + ' 560 ' + (t + 128)
      + ' 549 ' + (t + 128) + ' C536 ' + (t + 128) + ' 528 ' + (t + 120)
      + ' 528 ' + (t + 107) + ' Z';
}

function curlPath(step: Fr4Step): string {
  const t = step.rollY;
  return step.side === 'left'
    ? 'M57 ' + (t + 104) + ' C59 ' + (t + 90) + ' 68 ' + (t + 83)
      + ' 78 ' + (t + 83) + ' C90 ' + (t + 83) + ' 99 ' + (t + 95)
      + ' 99 ' + (t + 108) + ' C99 ' + (t + 122) + ' 90 ' + (t + 129)
      + ' 78 ' + (t + 129) + ' C66 ' + (t + 129) + ' 57 ' + (t + 120)
      + ' 57 ' + (t + 104) + ' Z'
    : 'M528 ' + (t + 105) + ' C528 ' + (t + 94) + ' 538 ' + (t + 83)
      + ' 549 ' + (t + 83) + ' C561 ' + (t + 83) + ' 570 ' + (t + 94)
      + ' 570 ' + (t + 107) + ' C570 ' + (t + 121) + ' 561 ' + (t + 128)
      + ' 549 ' + (t + 128) + ' C536 ' + (t + 128) + ' 528 ' + (t + 120)
      + ' 528 ' + (t + 105) + ' Z';
}

const percent = (value: number) => (value / FR4_SIZE * 100) + '%';

export interface Fr4ScrollRibbonsProps {
  className?: string;
}

export default function Fr4ScrollRibbons({ className = '' }: Fr4ScrollRibbonsProps) {
  const unique = useId().replace(/:/g, '');
  const headingId = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLElement | null>(null);
  const [unfolded, setUnfolded] = useState(false);
  const [focused, setFocused] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? focused ?? selected;
  const shadow = 'fr4-shadow-' + unique;
  const rollLight = 'fr4-roll-light-' + unique;

  // Each roll unspools when its section enters the viewport, only once.
  // Hover and selection shade only the paper, keeping the printed artwork clear.
  useEffect(() => {
    const target = root.current;
    if (!target) return;
    if (typeof IntersectionObserver === 'undefined') {
      setUnfolded(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setUnfolded(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  function keyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowDown' || event.key === 'ArrowRight'
      ? (index + 1) % FR4_STEPS.length
      : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
        ? (index + FR4_STEPS.length - 1) % FR4_STEPS.length
        : event.key === 'Home' ? 0 : event.key === 'End' ? FR4_STEPS.length - 1 : null;
    if (next !== null) {
      event.preventDefault();
      buttons.current[next]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setSelected(null);
      setHovered(null);
    }
  }

  return (
    <section ref={root} className={'fr4-module' + (unfolded ? ' is-unfolded' : '') + (className ? ' ' + className : '')} data-fr4-root="true"
      aria-labelledby={headingId}>
      <h2 className="fr4-visually-hidden" id={headingId}>
        Bốn dải ribbon cuộn giấy — bốn bước phát triển
      </h2>
      <div className="fr4-stage">
        <svg className="fr4-svg" viewBox="0 0 626 626" aria-hidden="true"
          preserveAspectRatio="xMidYMid meet">
          <defs>
            <filter id={shadow} x="-15%" y="-25%" width="130%" height="160%">
              <feDropShadow dx="2" dy="5" stdDeviation="6"
                floodColor="#454545" floodOpacity=".22" />
            </filter>
            <linearGradient id={rollLight} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity=".30" />
              <stop offset=".54" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity=".18" />
            </linearGradient>
            {FR4_STEPS.map((step, index) => (
              <clipPath key={'clip-' + step.id} id={'fr4-clip-' + unique + '-' + index} clipPathUnits="userSpaceOnUse">
                <rect className={'fr4-reveal-window fr4-reveal-window--' + step.side}
                  x="56" y={step.rollY - 2} width="515" height="134"
                  style={{ '--fr4-delay': (index * 190) + 'ms' } as MotionStyle} />
              </clipPath>
            ))}
            {FR4_STEPS.map((step, index) => (
              <linearGradient key={step.id} id={'fr4-gradient-' + unique + '-' + index}
                x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={step.color1} />
                <stop offset="1" stopColor={step.color2} />
              </linearGradient>
            ))}
          </defs>
          {FR4_STEPS.map((step, index) => {
            const left = step.side === 'left';
            const y = step.bannerY;
            const geometry = panelPath(step);
            const copyX = left ? 306 : 97;
            return (
              <g key={step.id}
                className={'fr4-row fr4-row--' + step.side + (active === index ? ' is-active' : '')}
                style={{ '--fr4-delay': (index * 190) + 'ms' } as MotionStyle}>

                <g className="fr4-surface">
                  <g className="fr4-paper" filter={'url(#' + shadow + ')'}>
                    <g className="fr4-sheet" clipPath={'url(#fr4-clip-' + unique + '-' + index + ')'}>
                      <path d={geometry} fill={'url(#fr4-gradient-' + unique + '-' + index + ')'} />
                    </g>
                    <g className="fr4-cylinder">
                      <path className="fr4-roll" d={rollPath(step)} fill={step.roll} />
                      <path className="fr4-roll-glimmer" d={rollPath(step)} fill={'url(#' + rollLight + ')'} />
                      <path className="fr4-curl" d={curlPath(step)} fill="#fff" opacity={left ? .43 : .36} />
                    </g>
                  </g>
                  <g className="fr4-printed" clipPath={'url(#fr4-clip-' + unique + '-' + index + ')'}>
                    <line className="fr4-divider" x1={left ? 197 : 428} x2={left ? 197 : 428}
                      y1={y + 10} y2={y + 82} />
                    <text className="fr4-number" x={left ? 118 : 447} y={y + 64}>
                      {step.number}
                    </text>
                    <text className="fr4-title" x={left ? 305 : copyX} y={y + 36}>
                      {step.title}
                    </text>
                    <text className="fr4-description fr4-description--desktop" x={copyX} y={y + 54}>
                      {step.lines.map((line, lineNo) => (
                        <tspan key={lineNo} x={copyX} dy={lineNo ? 8.5 : 0}>{line}</tspan>
                      ))}
                    </text>
                    <text className="fr4-description fr4-description--mobile" x={copyX} y={y + 57}>
                      {step.shortLines.map((line, lineNo) => (
                        <tspan key={lineNo} x={copyX} dy={lineNo ? 14.5 : 0}>{line}</tspan>
                      ))}
                    </text>
                  </g>
                </g>
              </g>
            );
          })}
        </svg>
        {FR4_STEPS.map((step, index) => {
          const Icon = step.icon;
          const left = step.side === 'left';
          return (
            <span key={step.id}
              className={'fr4-icon fr4-icon--' + step.id + (active === index ? ' is-active' : '')}
              style={{
                left: percent(left ? 215 : (index === 3 ? 352 : 353)),
                top: percent(step.bannerY + (left ? 24 : 22)),
                width: percent(left ? 60 : 61),
                height: percent(60),
                color: step.iconColor,
                '--fr4-icon-delay': (index * 190 + 825) + 'ms',
              } as MotionStyle}
              aria-hidden="true">
              <Icon />
            </span>
          );
        })}
        <ol className="fr4-interactions" aria-label="Chọn một trong bốn bước">
          {FR4_STEPS.map((step, index) => (
            <li className="fr4-interaction" key={step.id}
              style={{
                left: percent(56), top: percent(step.rollY),
                width: percent(515), height: percent(130),
              }}>
              <button type="button" className="fr4-button"
                ref={node => { buttons.current[index] = node; }}
                aria-label={'Bước ' + step.number + '. ' + step.accessibleTitle + '. ' + step.description}
                aria-pressed={selected === index}
                onFocus={() => setFocused(index)}
                onBlur={() => setFocused(current => current === index ? null : current)}
                onClick={() => setSelected(current => current === index ? null : index)}
                onPointerEnter={event => {
                  if (event.pointerType !== 'touch') setHovered(index);
                }}
                onPointerLeave={() => setHovered(current => current === index ? null : current)}
                onKeyDown={event => keyboard(event, index)}>
                <span className="fr4-visually-hidden">{step.accessibleTitle}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
