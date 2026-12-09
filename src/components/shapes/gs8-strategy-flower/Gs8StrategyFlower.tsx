'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { FaEarthAfrica } from 'react-icons/fa6';
import { center, fittedPetal, fold, globeOutline, globeRadius, petals } from './flower-geometry';
import { steps } from './strategy-flower.config';
import './gs8-strategy-flower.css';

type BloomStyle = CSSProperties & { '--gs8-delay': string; '--gs8-ink'?: string };

export default function Gs8StrategyFlower() {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const [play, setPlay] = useState<number | null>(null);

  useEffect(() => {
    const node = button.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setPlay(previous => previous || 1);
      return;
    }

    setPlay(previous => previous ?? 0);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .22) return;
      setPlay(previous => previous || 1);
      observer.disconnect();
    }, { threshold: .22 });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="gs8-section" aria-label="Bông hoa tám bước hoạch định chiến lược">
      <button ref={button} className="gs8-replay" type="button"
        aria-label="Phát lại hiệu ứng nở cánh hoa"
        onClick={() => setPlay(previous => (previous ?? 0) + 1)}>
        <svg key={play} className="gs8-artwork" viewBox="0 0 424 290"
          data-bloom={play === null ? undefined : play === 0 ? 'waiting' : 'playing'}
          aria-hidden="true" focusable="false">
          {steps.map(({ title, color, tip, icon: Icon }, index) => {
            const { path, transform } = fittedPetal(index);
            const { label: [labelX, labelY], icon: [iconX, iconY] } = petals[index];
            const clip = `${id}-petal-${index}`;
            const position = String(index + 1).padStart(2, '0');

            return (
              <g key={title} className="gs8-petal" style={{ '--gs8-delay': `${index * 105}ms` } as BloomStyle}>
                <clipPath id={clip} clipPathUnits="userSpaceOnUse">
                  <path d={path} transform={transform} />
                </clipPath>
                <g clipPath={`url(#${clip})`}>
                  <rect width={424} height={290} fill={color} />
                  <g transform={`translate(${center.x} ${center.y}) rotate(${index * 45})`}>
                    <path d="M-80 -150 H80 V-105 H-80 Z" fill={tip} />
                    <path d={fold} fill="#fff" opacity=".52" />
                  </g>
                  <text className="gs8-number" x={labelX} y={labelY + 4} textAnchor="middle">{position}</text>
                  <Icon x={iconX - 10} y={iconY - 10} size={20} color="#fff" />
                </g>
              </g>
            );
          })}
          <g className="gs8-globe" transform={`translate(${center.x} ${center.y})`}>
            <g transform={`scale(${globeRadius / globeOutline.r}) translate(${-globeOutline.cx} ${-globeOutline.cy})`}>
              <circle {...globeOutline} fill="#fff" />
            </g>
            <FaEarthAfrica x={-40.5} y={-40.5} size={81} color="#a1a5a8" />
          </g>
          {steps.map(({ title, lines, note: [x, y], ink }, index) => (
            <g className="gs8-note" key={title} transform={`translate(${x} ${y})`}
              style={{ '--gs8-delay': `${330 + index * 105}ms`, '--gs8-ink': ink } as BloomStyle}>
              <text className="gs8-title" textAnchor="middle">{title}</text>
              <line className="gs8-note-rule" x1={-37} x2={37} y1={4} y2={4} />
              <text className="gs8-copy" textAnchor="middle">
                {lines.map((line, n) => <tspan x={0} y={15 + n * 11} key={line}>{line}</tspan>)}
              </text>
            </g>
          ))}
        </svg>
      </button>
      <ol className="gs8-screen-reader">
        {steps.map(({ title, lines }) => <li key={title}>{title}. {lines.join('. ')}.</li>)}
      </ol>
    </section>
  );
}
