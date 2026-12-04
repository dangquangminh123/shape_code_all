'use client';

import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { RC4_STEPS } from './rc4-rolled-arrows.config';
import './rc4-rolled-arrows.css';

type MotionStyle = CSSProperties & { '--rc4-delay'?: string };
const pct = (n: number) => (n / 10) + '%';

function paper(y: number) {
  return 'M233 ' + y + ' H758 L800 ' + (y + 53) + ' L758 ' + (y + 106)
    + ' H180 V' + (y + 44) + ' Q180 ' + y + ' 233 ' + y + ' Z';
}
function cylinder(y: number) {
  return 'M180 ' + (y + 42) + ' C180 ' + (y + 12) + ' 201 ' + y + ' 237 ' + y
    + ' H257 V' + (y + 139) + ' C212 ' + (y + 134) + ' 180 ' + (y + 147)
    + ' 180 ' + (y + 148) + ' Z';
}
function silver(y: number) {
  return 'M180 ' + (y + 147) + ' C180 ' + (y + 119) + ' 206 ' + (y + 105) + ' 257 ' + (y + 105)
    + ' V' + (y + 136) + ' H315 C344 ' + (y + 136) + ' 356 ' + (y + 144) + ' 356 ' + (y + 156)
    + ' C356 ' + (y + 176) + ' 335 ' + (y + 180) + ' 306 ' + (y + 180)
    + ' H230 C196 ' + (y + 180) + ' 180 ' + (y + 165) + ' 180 ' + (y + 147) + ' Z';
}

export interface Rc4RolledArrowsProps { className?: string; }

export default function Rc4RolledArrows({ className = '' }: Rc4RolledArrowsProps) {
  const uid = useId().replace(/:/g, '');
  const headingId = useId();
  const root = useRef<HTMLElement | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = hovered ?? focused ?? selected;

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: .13 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = RC4_STEPS.length;
    const next = event.key === 'ArrowDown' || event.key === 'ArrowRight'
      ? (index + 1) % count
      : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
        ? (index + count - 1) % count
        : event.key === 'Home' ? 0
          : event.key === 'End' ? count - 1 : null;
    if (next !== null) {
      event.preventDefault();
      buttons.current[next]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setHovered(null);
      setSelected(null);
    }
  }

  return (
    <section ref={root} aria-labelledby={headingId} data-rc4-root="true"
      className={'rc4-module' + (visible ? ' is-visible' : '') + (className ? ' ' + className : '')}>
      <h2 id={headingId} className="rc4-visually-hidden">
        Bốn mũi tên cuộn giấy – bốn bước phát triển
      </h2>
      <div className="rc4-artboard">
        <svg className="rc4-svg" viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true">
          <defs>
            <filter id={'rc4-shadow-' + uid} x="-15%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
            <filter id={'rc4-drop-' + uid} x="-18%" y="-50%" width="145%" height="205%">
              <feDropShadow dx="3" dy="7" stdDeviation="6" floodColor="#1d2530" floodOpacity=".18" />
            </filter>
            <linearGradient id={'rc4-silver-' + uid} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8c8c8c" />
              <stop offset=".17" stopColor="#c8c8c8" />
              <stop offset=".36" stopColor="#f2f2f2" />
              <stop offset=".51" stopColor="#b9b9b9" />
              <stop offset=".68" stopColor="#f8f8f8" />
              <stop offset="1" stopColor="#8b8b8b" />
            </linearGradient>
            {RC4_STEPS.map((step, index) => (
              <Fragment key={step.id}>
                <linearGradient id={'rc4-paper-' + uid + '-' + index} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor={step.colors.dark} />
                  <stop offset=".25" stopColor={step.colors.base} />
                  <stop offset=".72" stopColor={step.colors.base} />
                  <stop offset="1" stopColor={step.colors.bright} />
                </linearGradient>
                <linearGradient id={'rc4-roll-' + uid + '-' + index} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor={step.colors.bright} />
                  <stop offset=".2" stopColor={step.colors.gleam} />
                  <stop offset=".52" stopColor={step.colors.base} />
                  <stop offset="1" stopColor={step.colors.dark} />
                </linearGradient>
                <linearGradient id={'rc4-back-' + uid + '-' + index} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={step.colors.dark} />
                  <stop offset=".65" stopColor={step.colors.base} />
                  <stop offset="1" stopColor={step.colors.dark} />
                </linearGradient>
                <clipPath id={'rc4-window-' + uid + '-' + index} clipPathUnits="userSpaceOnUse">
                  <rect className="rc4-paper-window" x="179" y={step.y - 3} width="623" height="114"
                    style={{ '--rc4-delay': (index * 215) + 'ms' } as MotionStyle} />
                </clipPath>
                <clipPath id={'rc4-roll-clip-' + uid + '-' + index} clipPathUnits="userSpaceOnUse">
                  <path d={cylinder(step.y)} />
                </clipPath>
              </Fragment>
            ))}
          </defs>

          {RC4_STEPS.map((step, index) => {
            const delay = (index * 215) + 'ms';
            const clipUrl = 'url(#rc4-window-' + uid + '-' + index + ')';
            const Icon = step.icon;
            return (
              <g key={step.id} className={'rc4-row' + (active === index ? ' is-active' : '')}
                style={{ '--rc4-delay': delay } as MotionStyle}>
                <ellipse cx="476" cy={step.y + 169} rx="291" ry="21" fill="#4c4c4c" opacity=".15"
                  filter={'url(#rc4-shadow-' + uid + ')'} />
                <g className="rc4-visual">
                  <g className="rc4-unrolling-paper" clipPath={clipUrl}>
                    <path d={paper(step.y)}
                      fill={'url(#rc4-paper-' + uid + '-' + index + ')'}
                      filter={'url(#rc4-drop-' + uid + ')'} />
                    <g className="rc4-print">
                      <text className="rc4-letter" x="267" y={step.y + 65} textAnchor="middle">
                        {step.letter}
                      </text>
                      <text className="rc4-subtitle" x="229" y={step.y + 88}>
                        {step.subtitle}
                      </text>
                      <text className="rc4-title" x="383" y={step.y + 33}>
                        {step.title}
                      </text>
                      <path className="rc4-rule" d={'M383 ' + (step.y + 44) + ' H661'} />
                      <text className="rc4-description rc4-description--desktop" x="383" y={step.y + 62}>
                        {step.lines.map((line, lineIndex) => (
                          <tspan key={lineIndex} x="383" dy={lineIndex ? 14 : 0}>{line}</tspan>
                        ))}
                      </text>
                      <text className="rc4-description rc4-description--mobile" x="383" y={step.y + 68}>
                        {step.shortLines.map((line, lineIndex) => (
                          <tspan key={lineIndex} x="383" dy={lineIndex ? 22 : 0}>{line}</tspan>
                        ))}
                      </text>
                      <g className="rc4-icon" transform={'translate(695 ' + (step.y + 32) + ')'}>
                        <Icon size={43} color="#fff" aria-hidden="true" />
                      </g>
                    </g>
                  </g>
                  <g className="rc4-rolling-cylinder"
                    style={{ '--rc4-delay': delay } as MotionStyle}>
                    <path d={'M256 ' + (step.y + 105) + ' H355 V' + (step.y + 159)
                      + ' H256 Z'} fill={'url(#rc4-back-' + uid + '-' + index + ')'} />
                    <path d={cylinder(step.y)}
                      fill={'url(#rc4-roll-' + uid + '-' + index + ')'} />
                    <g clipPath={'url(#rc4-roll-clip-' + uid + '-' + index + ')'}>
                      <path className="rc4-roll-shine" d={'M198 ' + (step.y + 12)
                        + ' V' + (step.y + 151)}
                        fill="none" stroke="#fff" strokeWidth="18" strokeOpacity=".20" />
                    </g>
                    <path className="rc4-silver-curl" d={silver(step.y)}
                      fill={'url(#rc4-silver-' + uid + ')'}
                      filter={'url(#rc4-drop-' + uid + ')'} />
                    <path d={'M256 ' + (step.y + 136) + ' H315'} stroke="#e8e8e8"
                      strokeWidth="1.8" fill="none" strokeOpacity=".65" />
                  </g>
                </g>
              </g>
            );
          })}
        </svg>

        <ol className="rc4-hit-list" aria-label="Chọn một trong bốn bước">
          {RC4_STEPS.map((step, index) => (
            <li key={step.id} className="rc4-hit" style={{
              left: pct(180), top: pct(step.y), width: pct(620), height: pct(182)
            }}>
              <button type="button" className="rc4-control"
                ref={node => { controls.current[index] = node; }}
                aria-pressed={selected === index}
                aria-label={'Bước ' + (index + 1) + ': ' + step.title + '. ' + step.description}
                onPointerEnter={e => { if (e.pointerType !== 'touch') setHovered(index); }}
                onPointerLeave={() => setHovered(current => current === index ? null : current)}
                onFocus={() => setFocused(index)}
                onBlur={() => setFocused(current => current === index ? null : current)}
                onClick={() => setSelected(current => current === index ? null : index)}
                onKeyDown={e => onKeyDown(e, index)}>
                <span className="rc4-visually-hidden">{step.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
