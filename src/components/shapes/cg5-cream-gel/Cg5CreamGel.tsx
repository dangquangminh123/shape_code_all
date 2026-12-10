'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { gelFit, gelContour, tubeBody, tubeCap } from './cream-gel-geometry';
import { gelSteps } from './cream-gel-steps';
import './cg5-cream-gel.css';

export default function Cg5CreamGel() {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    const node = button.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setPlay(previous => previous || 1);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .22) return;
      setPlay(previous => previous || 1);
      observer.disconnect();
    }, { threshold: .22 });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="cg5-section" aria-label="Năm bước chăm sóc da với kem dưỡng">
      <noscript><style>{'.cg5-art[data-motion="waiting"] .cg5-entry { opacity: 1 }'}</style></noscript>
      <button ref={button} className="cg5-replay" type="button"
        aria-label="Phát lại hiệu ứng bình kem và dải gel" onClick={() => setPlay(previous => previous + 1)}>
        <svg key={play} className="cg5-art" viewBox="16 0 232 260"
          data-motion={play ? 'playing' : 'waiting'} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`${id}-backdrop`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#b5c7cf" />
              <stop offset=".54" stopColor="#e3ebec" />
              <stop offset="1" stopColor="#cedde4" />
            </linearGradient>
            <linearGradient id={`${id}-pearl`} x2="1" y2="0">
              <stop stopColor="#aca094" />
              <stop offset=".11" stopColor="#e6ddd1" />
              <stop offset=".3" stopColor="#fbf8f2" />
              <stop offset=".52" stopColor="#e4dbcf" />
              <stop offset=".7" stopColor="#c5b9ab" />
              <stop offset=".86" stopColor="#f3eee6" />
              <stop offset="1" stopColor="#a69a8e" />
            </linearGradient>
            <linearGradient id={`${id}-tube-edge`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#8f8174" stopOpacity=".32" />
              <stop offset=".15" stopColor="#fff" stopOpacity=".19" />
              <stop offset=".67" stopColor="#fff" stopOpacity=".04" />
              <stop offset="1" stopColor="#7d6d5c" stopOpacity=".23" />
            </linearGradient>
            <linearGradient id={`${id}-seal`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#f1ebe2" />
              <stop offset=".45" stopColor="#d7cdc2" />
              <stop offset="1" stopColor="#a79a8c" />
            </linearGradient>
            <linearGradient id={`${id}-metal`} x2="1" y2="0">
              <stop stopColor="#77604e" />
              <stop offset=".08" stopColor="#dcc8b0" />
              <stop offset=".2" stopColor="#fbf0e1" />
              <stop offset=".31" stopColor="#b5987d" />
              <stop offset=".58" stopColor="#725744" />
              <stop offset=".71" stopColor="#c4a98c" />
              <stop offset=".86" stopColor="#e5cfb7" />
              <stop offset="1" stopColor="#8b6c53" />
            </linearGradient>
            <linearGradient id={`${id}-cap-edge`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#fff" stopOpacity=".4" />
              <stop offset=".21" stopColor="#fff" stopOpacity="0" />
              <stop offset=".8" stopColor="#39291e" stopOpacity="0" />
              <stop offset="1" stopColor="#39291e" stopOpacity=".38" />
            </linearGradient>
            <radialGradient id={`${id}-floor`}>
              <stop stopColor="#594b3f" stopOpacity=".36" />
              <stop offset=".65" stopColor="#594b3f" stopOpacity=".13" />
              <stop offset="1" stopColor="#594b3f" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${id}-reflection`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
            <mask id={`${id}-reflection-mask`} maskUnits="userSpaceOnUse" x="18" y="226" width="94" height="28">
              <rect x="18" y="226" width="94" height="28" fill={`url(#${id}-reflection)`} />
            </mask>
            <g id={`${id}-tube`} transform="translate(36.5 46.5) scale(.273 .34)">
              <path d="M25 423 Q93 439 168 426 V450 Q98 462 25 446 Z" fill={`url(#${id}-metal)`} />
              <path d={tubeBody} fill={`url(#${id}-pearl)`} />
              <path d={tubeBody} fill={`url(#${id}-tube-edge)`} />
              <rect x=".3" y="4" width="206.7" height="20" fill={`url(#${id}-seal)`} />
              <path d={tubeCap} fill={`url(#${id}-metal)`} />
              <path d={tubeCap} fill={`url(#${id}-cap-edge)`} />
            </g>

            <path id={`${id}-gel`} d={gelContour} transform={gelFit} />
            <clipPath id={`${id}-gel-silhouette`}><use href={`#${id}-gel`} /></clipPath>
            <linearGradient id={`${id}-gel-sheen`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#fff" stopOpacity=".28" />
              <stop offset=".58" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#160c18" stopOpacity=".16" />
            </linearGradient>
          </defs>

          <rect x="137" width="95" height="260" fill={`url(#${id}-backdrop)`} />
          <g className="cg5-entry cg5-tube-entry">
            <ellipse cx="63" cy="226" rx="44" ry="12" fill={`url(#${id}-floor)`} />
            <g mask={`url(#${id}-reflection-mask)`} opacity=".4">
              <g transform="translate(0 454) scale(1 -1)">
                <g className="cg5-tube-sway"><use href={`#${id}-tube`} /></g>
              </g>
            </g>
            <g className="cg5-tube-sway"><use href={`#${id}-tube`} /></g>
          </g>

          {gelSteps.map(({ title, lines, y, light, color, shade, icon: Icon }, index) => {
            const mirrored = index % 2 === 1;
            const paint = `${id}-paint-${index}`;
            const spread = `${id}-spread-${index}`;
            return (
              <g key={title} className="cg5-gel" transform={`translate(${mirrored ? 153 : 126} ${y})`}
                style={{ '--cg5-delay': `${720 + index * 410}ms` } as CSSProperties}>
                <defs>
                  <linearGradient id={paint} x1="0" x2="1" y1=".06" y2=".83">
                    <stop stopColor={light} />
                    <stop offset=".53" stopColor={color} />
                    <stop offset="1" stopColor={shade} />
                  </linearGradient>
                  <clipPath id={spread}>
                    <path className="cg5-gel-flow" d="M-7-9H112C102 1 107 8 101 16S104 32 98 40Q93 48 97 57H-7Z" />
                  </clipPath>
                </defs>
                <g className="cg5-entry cg5-gel-shadow" transform={mirrored ? 'translate(90 0) scale(-1 1)' : undefined}>
                  <g className="cg5-gel-surface" clipPath={`url(#${spread})`}>
                    <use href={`#${id}-gel`} fill={`url(#${paint})`} />
                    <use href={`#${id}-gel`} fill={`url(#${id}-gel-sheen)`} />
                    <path clipPath={`url(#${id}-gel-silhouette)`}
                      d="M-1 35C4 43 8 38 13 38L11 49H-1Z" fill={shade} />
                  </g>
                </g>
                <g className="cg5-entry cg5-gel-copy" textAnchor="middle" fill="#fff">
                  <text className="cg5-number" x="44" y="14">{String(index + 1).padStart(2, '0')}</text>
                  <text className="cg5-title" x="44" y="21.5">{title}</text>
                  <text className="cg5-description">
                    {lines.map((line, row) => <tspan key={line} x="44" y={27 + row * 5.8}>{line}</tspan>)}
                  </text>
                  <Icon x={39.7} y={35} size={8.6} color="#fff" strokeWidth={2.3} />
                </g>
              </g>
            );
          })}
        </svg>
      </button>
      <ol className="cg5-accessible-steps">
        {gelSteps.map(({ title, lines }) => <li key={title}>{title}. {lines.join(' ')}.</li>)}
      </ol>
    </section>
  );
}
