'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { FiAward, FiClock, FiShield, FiUsers } from 'react-icons/fi';
import { banner, dress, fitContour, hanger, rack } from './dress-rack-contours';
import './dh4-dress-rack.css';

const railY = 79.5;
const garments = [
  {
    x: 168.5, y: 109, tip: 285, percent: 30, label: 'Váy ôm', stripX: 178.6, stripAngle: -81,
    title: 'Thanh lịch', lines: ['Tông màu trầm', 'Dáng ôm gọn'],
    color: '#0a5064', light: '#2b7589', shade: '#073440', ink: '#fff', icon: FiAward,
  },
  {
    x: 152.5, y: 137, tip: 301, percent: 40, label: 'Váy midi', stripX: 164.1, stripAngle: 77,
    title: 'Nổi bật', lines: ['Gam cam ấm', 'Dễ phối đồ'],
    color: '#ce521e', light: '#fa823f', shade: '#942f0d', ink: '#fff', icon: FiUsers,
  },
  {
    x: 136.5, y: 165, tip: 317, percent: 50, label: 'Váy xòe', stripX: 154.4, stripAngle: 76,
    title: 'Nhẹ nhàng', lines: ['Vải mềm rủ', 'Dáng xòe nhẹ'],
    color: '#128395', light: '#44b9c3', shade: '#09616d', ink: '#fff', icon: FiClock,
  },
  {
    x: 120.5, y: 193, tip: 333, percent: 60, label: 'Váy maxi', stripX: 143.8, stripAngle: 76,
    title: 'Thoải mái', lines: ['Dáng dài thoáng', 'Sắc vàng ấm'],
    color: '#ffb918', light: '#ffda46', shade: '#de8908', ink: '#352509', icon: FiShield,
  },
] as const;

const swayFrames = [
  { offset: 0, transform: 'rotate(0deg)', easing: 'ease-out' },
  { offset: .19, transform: 'rotate(2deg)', easing: 'ease-in-out' },
  { offset: .42, transform: 'rotate(-1.7deg)', easing: 'ease-in-out' },
  { offset: .62, transform: 'rotate(1deg)', easing: 'ease-in-out' },
  { offset: .81, transform: 'rotate(-.45deg)', easing: 'ease-in-out' },
  { offset: 1, transform: 'rotate(0deg)' },
];

function sway(node: SVGGElement) {
  if (!node.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (node.getAnimations({ subtree: true }).some(animation => animation.playState !== 'finished')) return;
  node.animate(swayFrames, { duration: 1900 });
}

export default function Dh4DressRack() {
  const id = useId();
  const scene = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .22) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: .22 });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="dh4-section" aria-label="Giá treo bộ sưu tập bốn váy">
      <noscript><style>{'.dh4-stage[data-motion="waiting"] .dh4-arrival { opacity: 1 }'}</style></noscript>
      <div ref={scene} className="dh4-stage" data-motion={entered ? 'entering' : 'waiting'}>
        <svg className="dh4-art" viewBox="0 0 290 187">
          <defs>
            <path id={`${id}-rack`} d={rack.path} />
            <path id={`${id}-hanger`} d={hanger.path} fillRule="evenodd" />
            <path id={`${id}-dress`} d={dress.path} />
            <path id={`${id}-banner`} d={banner.path} />
            <clipPath id={`${id}-left-post`}>
              <rect x="98" y="73" width="8" height="163" />
              <rect x="78" y="233" width="50" height="11" />
            </clipPath>
            <clipPath id={`${id}-right-post`}>
              <rect x="181.5" y="73" width="7.8" height="163" />
              <rect x="160" y="233" width="50" height="11" />
            </clipPath>
            <linearGradient id={`${id}-posts`} x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#a38f79" />
              <stop offset=".48" stopColor="#d5c8b7" />
              <stop offset="1" stopColor="#b09b84" />
            </linearGradient>
            <linearGradient id={`${id}-rail`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#ab9885" />
              <stop offset="1" stopColor="#7d6c5b" />
            </linearGradient>
            <radialGradient id={`${id}-shadow`}>
              <stop stopColor="#574c3e" stopOpacity=".22" />
              <stop offset="1" stopColor="#574c3e" stopOpacity="0" />
            </radialGradient>
            {garments.map(({ percent, color, light, shade }) => (
              <linearGradient key={percent} id={`${id}-fabric-${percent}`} x1="0" x2="1" y1="0" y2=".07">
                <stop stopColor={shade} />
                <stop offset=".38" stopColor={light} />
                <stop offset=".62" stopColor={color} />
                <stop offset=".88" stopColor={color} />
                <stop offset="1" stopColor={shade} />
              </linearGradient>
            ))}
          </defs>

          <g transform="translate(-70 -65)">
            <g className="dh4-arrival dh4-rack-drop" aria-hidden="true" pointerEvents="none">
              <ellipse cx="144" cy="241" rx="83" ry="5" fill={`url(#${id}-shadow)`} />
              <rect x="102" y="77.6" width="84" height="4.26" rx=".4" fill={`url(#${id}-rail)`} />
              <g clipPath={`url(#${id}-right-post)`}>
                <use href={`#${id}-rack`} transform={fitContour(rack.bounds, -.8, 74, 208.8, 168)}
                  fill={`url(#${id}-posts)`} />
              </g>
            </g>

            {garments.map(({ x, y, tip, percent, label, stripX, stripAngle, title, lines, color, shade, ink, icon: Icon }, index) => (
              <g key={percent} className="dh4-suspension" role="button" tabIndex={0}
                aria-label={`Lắc ${label.toLowerCase()}, ${title}. ${lines.join(', ')}. ${percent}%.`}
                style={{
                  transformOrigin: `${x}px ${railY}px`,
                  '--dh4-hook-delay': `${720 + index * 115}ms`,
                  '--dh4-dress-delay': `${1550 + index * 155}ms`,
                } as CSSProperties}
                onPointerEnter={event => { if (event.pointerType === 'mouse') sway(event.currentTarget); }}
                onClick={event => sway(event.currentTarget)}
                onKeyDown={event => {
                  if (event.key !== 'Enter' && event.key !== ' ') return;
                  event.preventDefault();
                  if (!event.repeat) sway(event.currentTarget);
                }}>
                <g className="dh4-arrival dh4-hook" aria-hidden="true">
                  <use href={`#${id}-hanger`} transform={fitContour(hanger.bounds, x - 26.5, 76.3, 53, 25)}
                    fill="#332b28" />
                </g>
                <g className="dh4-arrival dh4-garment" aria-hidden="true">
                  <use className="dh4-banner" href={`#${id}-banner`}
                    transform={fitContour(banner.bounds, x + 3, y, tip - x - 3, 28)} fill={color} />
                  <use className="dh4-fabric" href={`#${id}-dress`} transform={fitContour(dress.bounds, x - 35, 92, 70, 134)}
                    fill={`url(#${id}-fabric-${percent})`} />
                  <g fill={ink} pointerEvents="none">
                    <g transform={`translate(${stripX} ${y + 14}) rotate(${stripAngle})`}>
                      <rect x="-12.8" y="-4.3" width="25.6" height="8.6" fill={shade} opacity=".32" rx=".7" />
                      <text className="dh4-label" y="1.55" textAnchor="middle">{label}</text>
                    </g>
                    <text className="dh4-title" x={tip - 29} y={y + 10} textAnchor="end">{title}</text>
                    <text className="dh4-description" textAnchor="end">
                      <tspan x={tip - 29} y={y + 17.6}>{lines[0]}</tspan>
                      <tspan x={tip - 29} y={y + 24.2}>{lines[1]}</tspan>
                    </text>
                    <Icon x={tip - 21} y={y + 8.5} size={11} color={ink} />
                    <text className="dh4-percent" x={tip + 3} y={y + 17.7} fill="#302923"
                      textLength="17.4" lengthAdjust="spacingAndGlyphs">{percent}%</text>
                  </g>
                </g>
              </g>
            ))}

            <g className="dh4-arrival dh4-rack-drop" aria-hidden="true" pointerEvents="none">
              <g clipPath={`url(#${id}-left-post)`}>
                <use href={`#${id}-rack`} transform={fitContour(rack.bounds, 80, 74, 208.8, 168)}
                  fill={`url(#${id}-posts)`} />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </section>
  );
}
