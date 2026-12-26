'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './hanging-circles.css';

const assets = '/assets/shapes/hc4-hanging-circles';
const milestones = [
  {
    x: 105, y: 147.5, color: '#f2a900', year: 2014, title: 'Ý tưởng',
    lines: ['Từ một nét vẽ trên giấy,', 'nhóm bạn bắt đầu nghĩ', 'về chiếc đèn đầu tiên', 'cho góc học tập.'],
    short: ['Phác thảo', 'chiếc đèn', 'đầu tiên'],
  },
  {
    x: 254.5, y: 228, color: '#008fa3', year: 2015, title: 'Tạo mẫu',
    lines: ['Cả nhóm thử nhiều loại', 'giấy và chọn một lớp', 'giấy mỏng để ánh sáng', 'tỏa đều hơn.'],
    short: ['Thử giấy', 'để đèn tỏa', 'sáng đều'],
  },
  {
    x: 402.5, y: 131.5, color: '#ee5949', year: 2016, title: 'Ra mắt',
    lines: ['Những chiếc đèn giấy', 'đầu tiên được thắp lên', 'trong một hội chợ nhỏ', 'ở sân trường.'],
    short: ['Thắp đèn', 'tại hội chợ', 'đầu tiên'],
  },
  {
    x: 529, y: 266.5, color: '#bdc600', year: 2017, title: 'Lan tỏa',
    lines: ['Nhóm mở lớp cuối tuần', 'để các bạn nhỏ tự tay', 'làm đèn và mang về', 'góc học tập của mình.'],
    short: ['Mở lớp', 'làm đèn', 'cuối tuần'],
  },
] as const;

export default function HangingCircles({ id = 'hc4' }: { id?: string }) {
  const scene = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const [lit, setLit] = useState<number | null>(null);

  useEffect(() => {
    const node = scene.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setVisible(false);
      else if (entry.intersectionRatio >= 0.2) setVisible(true);
    }, { threshold: [0, 0.2] });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hc4-section" aria-label="Bốn mốc thời gian của xưởng đèn giấy">
      <noscript><style>{'.hc4-art[data-visible="false"] .hc4-part { opacity: 1 }'}</style></noscript>
      <svg ref={scene} className="hc4-art" viewBox="0 0 640 360" data-visible={visible}>
        <defs>
          <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
          <filter id={`${id}-cutout`} colorInterpolationFilters="sRGB">
            {/* Remove the white backing while keeping the dark metal opaque over the rim. */}
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -2 0 2 0" />
          </filter>
          <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-74" y="-74" width="148" height="148">
            <image href={`${assets}/hc4-face-mask.svg`} x="-73.5" y="-73.5" width="147" height="147" />
          </mask>
          {/* Crop the supplied clip without stretching its wire loop on shorter cords. */}
          <svg id={`${id}-clip`} x="-19" y="-108" width="40" height="46" viewBox="920 1030 208 239">
            <image href={`${assets}/hc4-clip.webp`} width="2048" height="1707" />
          </svg>
        </defs>

        {milestones.map(({ x, y, color, year, title, lines, short }, index) => (
          <g key={year} transform={`translate(${x} ${y})`} style={{ color, '--hc4-order': index } as CSSProperties}>
            <g className="hc4-part hc4-card" role="button" tabIndex={0}
              aria-label={`${year}, ${title}. ${lines.join(' ')}`}
              aria-pressed={lit === year}
              onClick={() => setLit(lit === year ? null : year)}
              onKeyDown={event => {
                if (event.key === 'Escape') setLit(null);
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                if (!event.repeat) setLit(lit === year ? null : year);
              }}>
              <circle cx="4" cy="7" r="73" fill="black" opacity=".39" filter={`url(#${id}-soft)`} pointerEvents="none" />
              <circle className="hc4-paper" r="73" fill="white" />
              <circle className="hc4-halo" r="72" fill="none" stroke="currentColor" strokeWidth="17"
                filter={`url(#${id}-soft)`} />
              <rect x="-74" y="-74" width="148" height="148" fill="currentColor" mask={`url(#${id}-face)`} />
              <text className="hc4-title" y="-37" fill="currentColor">{title.toUpperCase()}</text>
              <path d="M-30 -33H30" stroke="currentColor" strokeWidth=".6" opacity=".62" />
              <text className="hc4-copy">
                {lines.map((line, i) => <tspan key={line} x="0" y={-18 + i * 11.3}>{line}</tspan>)}
              </text>
              <text className="hc4-short">
                {short.map((line, i) => <tspan key={line} x="0" y={-12 + i * 18}>{line}</tspan>)}
              </text>
              <text className="hc4-year" y="51" fill="white">{year}</text>
            </g>

            <g className="hc4-part hc4-hanger" aria-hidden="true">
              <line x1="1.5" y1={-y} x2="1.5" y2="-106" stroke="#292929" strokeWidth="1.35" />
              <use href={`#${id}-clip`} filter={`url(#${id}-cutout)`} />
            </g>
          </g>
        ))}
      </svg>
    </section>
  );
}
