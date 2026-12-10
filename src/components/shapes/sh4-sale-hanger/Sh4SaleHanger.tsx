'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { FaCircle } from 'react-icons/fa6';
import { bags } from './sale-hanger-bags';
import { bagFit, bagOutline, hangerFit, hangerOutline, hookJoint, railY } from './sale-hanger-geometry';
import './sh4-sale-hanger.css';

const sceneSize = 450;
const viewBox = `0 0 ${sceneSize} ${sceneSize}`;
const frameOrigin = `${hookJoint.x / sceneSize * 100}% ${hookJoint.y / sceneSize * 100}%`;

export default function Sh4SaleHanger() {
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
    <section className="sh4-section" aria-label="Móc treo bốn túi SALE">
      <button className="sh4-replay" ref={button} type="button"
        aria-label="Phát lại hiệu ứng khung móc xoay và túi SALE đung đưa"
        onClick={() => setPlay(previous => previous + 1)}>
        <span key={play} className="sh4-scene" data-motion={play ? 'playing' : 'waiting'} aria-hidden="true">
          <svg className="sh4-art" viewBox={viewBox} focusable="false">
            <defs>
              <clipPath id={`${id}-hook`}><rect x="190" y="60" width="75" height={hookJoint.y - 60} /></clipPath>
              <radialGradient id={`${id}-shadow`}>
                <stop stopColor="#4c5660" stopOpacity=".26" />
                <stop offset=".61" stopColor="#7c8790" stopOpacity=".16" />
                <stop offset="1" stopColor="#7c8790" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse cx="225" cy="384" rx="154" ry="16" fill={`url(#${id}-shadow)`} />
            <g className="sh4-hook" fill="#29272c">
              <path d={`M${hookJoint.x - 1.9} ${hookJoint.y - 4}h3.8v6h-3.8Z`} />
              <g clipPath={`url(#${id}-hook)`}>
                <path d={hangerOutline} transform={hangerFit} fillRule="evenodd" />
              </g>
            </g>
          </svg>

          <svg className="sh4-art sh4-frame" viewBox={viewBox} focusable="false" style={{ transformOrigin: frameOrigin }}>
            <defs>
              <path id={`${id}-bag`} d={bagOutline} transform={bagFit} />
              <clipPath id={`${id}-bag-body`}><rect x="-1" width="122" height="126" /></clipPath>
              <clipPath id={`${id}-rail`}><rect x="80" y={hookJoint.y - .4} width="290" height="47" /></clipPath>
              <linearGradient id={`${id}-cord`} x1="0" x2="1" y1="0" y2="1">
                <stop stopColor="#fabb33" />
                <stop offset=".58" stopColor="#e6960a" />
                <stop offset="1" stopColor="#ffbb32" />
              </linearGradient>
            </defs>

            {bags.map(({ letter, x, y, height, angle, sway, delay, light, dark, path }) => {
              const paint = `${id}-paint-${letter}`;
              return (
                <g key={letter} transform={`translate(${x} ${railY})`}>
                  <g className="sh4-bag-swing" data-letter={letter}
                    style={{ '--sh4-angle': `${sway}deg`, '--sh4-delay': `${delay}ms` } as CSSProperties}>
                    <g transform={`translate(0 ${y - railY}) rotate(${angle}) translate(-60 0)`}>
                      <defs>
                        <linearGradient id={paint} x1=".14" x2=".86" y1="0" y2="1">
                          <stop stopColor={light} />
                          <stop offset="1" stopColor={dark} />
                        </linearGradient>
                      </defs>
                      <g clipPath={`url(#${id}-bag-body)`}>
                        <use className="sh4-bag-face" href={`#${id}-bag`}
                          transform={`scale(1 ${height / 124})`} fill={`url(#${paint})`} />
                        <path d={path} transform="translate(25 30)" fill="#fffefa" fillRule="evenodd" />
                      </g>
                      <path d="M43 10C43-1 46-24 60-24S77-1 77 10" fill="none"
                        stroke={`url(#${id}-cord)`} strokeWidth="3.8" strokeLinecap="round" />
                      <FaCircle className="sh4-eyelet" x={40} y={7} size={6} color="#fffefa" />
                      <FaCircle className="sh4-eyelet" x={74} y={7} size={6} color="#fffefa" />
                    </g>
                  </g>
                </g>
              );
            })}

            <g className="sh4-rail" clipPath={`url(#${id}-rail)`}>
              <path d={hangerOutline} transform={hangerFit} fill="#29272c" fillRule="evenodd" />
            </g>
          </svg>
        </span>
      </button>
    </section>
  );
}
