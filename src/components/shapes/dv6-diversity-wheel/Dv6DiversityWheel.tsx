'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FaCircle } from 'react-icons/fa6';
import './dv6-diversity-wheel.css';

const figures = [
  { angle: 0, base: '#503694', light: '#a791ca', dark: '#251745' },
  { angle: 60, base: '#2365b5', light: '#83b4eb', dark: '#103567' },
  { angle: 120, base: '#e83420', light: '#ff9370', dark: '#8d100c' },
  { angle: 180, base: '#39a768', light: '#9edab1', dark: '#1e6545' },
  { angle: 240, base: '#e8aa0a', light: '#ffe083', dark: '#91650b' },
  { angle: 300, base: '#74736e', light: '#c2c1b9', dark: '#363631' },
];

// Tight viewBox of the ribbon path in the supplied Illustrator SVG.
const ribbonMask = '/assets/shapes/dv6-diversity-wheel/dv6-ribbon-mask.svg';
const ribbon = { x: 0, y: -360, width: 243, height: 359.5 };
const fold = { x: -46, y: -420, width: 46.5, height: 840 };
const reverseFold = 'scale(-0.58 1)';

export default function Dv6DiversityWheel() {
  const id = useId().replace(/:/g, '');
  const button = useRef<HTMLButtonElement>(null);
  const [play, setPlay] = useState(0);
  const wheel = '#' + id + '-wheel';

  useEffect(() => {
    const node = button.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setPlay(1);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPlay(current => current || 1);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="dv6-section" aria-label="Vòng kết nối sáu sắc màu">
      <button className="dv6-replay" type="button" ref={button}
        aria-label="Phát lại hiệu ứng mở giấy của vòng sáu người"
        onClick={() => setPlay(current => current + 1)}>
        <svg key={play} className={play ? 'dv6-wheel is-unrolling' : 'dv6-wheel'}
          viewBox="-460 -420 920 840" aria-hidden="true" focusable="false">
          <defs>
            <mask id={id + '-body'} maskUnits="userSpaceOnUse" {...ribbon}>
              <image href={ribbonMask} {...ribbon} />
            </mask>
            {figures.map(({ angle, dark, base, light }) => (
              <linearGradient key={angle} id={id + '-ink-' + angle}
                x1="20%" y1="100%" x2="85%" y2="0%">
                <stop stopColor={dark} />
                <stop offset=".23" stopColor={base} />
                <stop offset=".61" stopColor={base} />
                <stop offset=".81" stopColor={light} />
                <stop offset=".92" stopColor={base} />
                <stop offset="1" stopColor={dark} />
              </linearGradient>
            ))}
            <linearGradient id={id + '-hem'} x1="0%" y1="0%" x2="100%" y2="25%">
              <stop stopColor="#fff" stopOpacity="0" />
              <stop offset=".48" stopColor="#fff" stopOpacity=".18" />
              <stop offset="1" stopColor="#171122" stopOpacity=".42" />
            </linearGradient>
            <g id={id + '-wheel'}>
              {figures.map(({ angle, base }) => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <g mask={`url(#${id}-body)`}>
                    <rect {...ribbon} fill={`url(#${id}-ink-${angle})`} />
                    <path d="M174 -362 C215 -329 213 -299 189 -266
                      C213 -279 235 -297 241 -315 L246 -365 Z"
                      fill={`url(#${id}-hem)`} />
                  </g>
                  <FaCircle x={48} y={-278} size={62} color={base} />
                </g>
              ))}
            </g>

            <clipPath id={id + '-open'} clipPathUnits="userSpaceOnUse">
              <rect className="dv6-travel" x="0" y="-420" width="1100" height="840" />
            </clipPath>
            <mask id={id + '-return'} maskUnits="userSpaceOnUse" {...fold} style={{ maskType: 'alpha' }}>
              <g transform={reverseFold}>
                <use className="dv6-counter-travel" href={wheel} />
              </g>
            </mask>
            <linearGradient id={id + '-paper-back'}>
              <stop stopColor="#252137" stopOpacity=".46" />
              <stop offset=".28" stopColor="#fff" stopOpacity=".66" />
              <stop offset=".57" stopColor="#fff" stopOpacity=".24" />
              <stop offset="1" stopColor="#251c30" stopOpacity=".35" />
            </linearGradient>
          </defs>

          {/* The compressed reverse side stays behind the stationary printed face. */}
          <g className="dv6-fold dv6-travel">
            <g mask={`url(#${id}-return)`}>
              <g transform={reverseFold}>
                <use className="dv6-counter-travel" href={wheel} />
              </g>
              <rect {...fold} fill={`url(#${id}-paper-back)`} />
            </g>
          </g>
          <g clipPath={`url(#${id}-open)`}>
            <use href={wheel} />
          </g>
        </svg>
      </button>
    </section>
  );
}
