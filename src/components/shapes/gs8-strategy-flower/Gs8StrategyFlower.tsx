'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { FaEarthAfrica } from 'react-icons/fa6';
import { artboard, center, fittedPetal, flowerTransform, fold, globeOutline, globeRadius, petals } from './flower-geometry';
import { steps } from './strategy-flower.config';
import './gs8-strategy-flower.css';

type BloomStyle = CSSProperties & { '--gs8-delay': string; '--gs8-ink'?: string };

// Paint from 08 back to 01 so every earlier petal covers the next one.
const petalPaintOrder = Array.from(petals.keys()).reverse();
const lastPetal = petals.length - 1;
const lastOutline = fittedPetal(lastPetal);
const iconSize = 15;
const petalDelay = (index: number): BloomStyle => ({ '--gs8-delay': `${index * 105}ms` });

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
        <svg key={play} className="gs8-artwork" viewBox={`0 0 ${artboard.width} ${artboard.height}`}
          data-bloom={play === null ? undefined : play === 0 ? 'waiting' : 'playing'}
          aria-hidden="true" focusable="false">
          <g className="gs8-flower" transform={flowerTransform}>
            <defs>
              {/* The last petal covers the first one at the seam that closes the ring. */}
              <mask id={`${id}-ring-seam`} maskUnits="userSpaceOnUse" x={0} y={0} {...artboard}>
                <rect {...artboard} fill="white" />
                <g className="gs8-motion" style={petalDelay(lastPetal)}>
                  <path d={lastOutline.path} transform={lastOutline.transform} fill="black" />
                </g>
              </mask>
              <clipPath id={`${id}-seam-hit`}>
                <path d={`M${center.x} ${center.y} l-180 -180 h180 Z`} />
              </clipPath>
            </defs>
            {petalPaintOrder.map(index => {
              const { title, color, tip, icon: Icon } = steps[index];
              const { path, transform } = fittedPetal(index);
              const { label: [labelX, labelY], icon: [iconX, iconY] } = petals[index];
              const clip = `${id}-petal-${index}`;
              const position = String(index + 1).padStart(2, '0');

              return (
                <g key={title} mask={index === 0 ? `url(#${id}-ring-seam)` : undefined}>
                  <g className={`gs8-petal gs8-motion${index === lastPetal ? ' gs8-petal--last' : ''}`}
                    style={petalDelay(index)}>
                    <clipPath id={clip} clipPathUnits="userSpaceOnUse">
                      <path d={path} transform={transform} />
                    </clipPath>
                    <g className="gs8-petal-surface" clipPath={`url(#${clip})`}>
                      <rect {...artboard} fill={color} />
                      <g transform={`translate(${center.x} ${center.y}) rotate(${index * 45})`}>
                        <path d="M-80 -150 H80 V-105 H-80 Z" fill={tip} />
                        <path d={fold} fill="#fff" opacity=".52" />
                      </g>
                      <text className="gs8-number" x={labelX} y={labelY} textAnchor="middle"
                        dominantBaseline="central">{position}</text>
                      <Icon className="gs8-petal-icon" x={iconX - iconSize / 2} y={iconY - iconSize / 2}
                        size={iconSize} color="#fff" />
                    </g>
                  </g>
                </g>
              );
            })}
            {/* A luminance mask does not change hit testing. Give the exposed seam to petal 08. */}
            <g clipPath={`url(#${id}-seam-hit)`}>
              <g className="gs8-motion" style={petalDelay(lastPetal)}>
                <path className="gs8-seam-hit" d={lastOutline.path} transform={lastOutline.transform} fill="transparent" />
              </g>
            </g>
            <g className="gs8-globe" transform={`translate(${center.x} ${center.y})`}>
              <g transform={`scale(${globeRadius / globeOutline.r}) translate(${-globeOutline.cx} ${-globeOutline.cy})`}>
                <circle {...globeOutline} fill="#fff" />
              </g>
              <FaEarthAfrica x={-40.5} y={-40.5} size={81} color="#a1a5a8" />
            </g>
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
