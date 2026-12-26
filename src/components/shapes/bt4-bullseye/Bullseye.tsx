'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { BsCircleFill } from 'react-icons/bs';
import './bullseye.css';

const assets = '/assets/shapes/bt4-bullseye';

// The four masks have different heights. Their pointed ends meet beside the target.
function maskBounds(y: number, height: number) {
  return { x: 133, y, width: 172.5, height };
}

const steps = [
  {
    number: '01', bounds: maskBounds(39, 86), center: 55, color: '#0e9fd5',
    title: 'Tư thế', short: 'Đứng vững',
    lines: ['Đứng hai chân rộng bằng vai,', 'giữ lưng thẳng và thả lỏng', 'hai vai một cách tự nhiên.'],
  },
  {
    number: '02', bounds: maskBounds(85, 41), center: 101, color: '#00a6a8',
    title: 'Kéo dây', short: 'Kéo thật đều',
    lines: ['Nâng cung lên ngang vai,', 'kéo dây đều tay về phía', 'điểm tựa quen thuộc bên má.'],
  },
  {
    number: '03', bounds: maskBounds(126, 37.5), center: 147, color: '#f3a323',
    title: 'Ngắm bia', short: 'Nhìn vào tâm',
    lines: ['Giữ nhịp thở chậm và đều,', 'hướng mắt vào giữa vòng', 'tròn đỏ trên mặt bia.'],
  },
  {
    number: '04', bounds: maskBounds(127.5, 82), center: 193, color: '#902380',
    title: 'Thả dây', short: 'Thả lỏng tay',
    lines: ['Thả lỏng các ngón tay và giữ', 'yên tay cầm cung cho đến', 'khi mũi tên chạm bia.'],
  },
] as const;

export default function Bullseye({ id = 'bt4' }: { id?: string }) {
  const scene = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = scene.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      // The SVG's blank margin can still touch the viewport after the artwork leaves.
      if (entry.intersectionRatio < 0.1) setVisible(false);
      else if (entry.intersectionRatio >= 0.5) setVisible(true);
    }, { threshold: [0.1, 0.5] });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="bt4-bullseye" className="bt4-section" aria-label="Bốn bước bắn cung">
      <noscript><style>{'.bt4-art[data-visible="false"] .bt4-part { opacity: 1 }'}</style></noscript>
      <svg ref={scene} className="bt4-art" viewBox="0 10 334 230" data-visible={visible}>
        <defs>
          <radialGradient id={`${id}-ground`}>
            <stop stopColor="#1d1113" stopOpacity=".66" />
            <stop offset="1" stopColor="#20191a" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation=".78" />
          </filter>
          <linearGradient id={`${id}-light`} x2="0" y2="1">
            <stop stopColor="white" stopOpacity=".12" />
            <stop offset=".5" stopColor="white" stopOpacity="0" />
            <stop offset="1" stopColor="#240424" stopOpacity=".08" />
          </linearGradient>
          {steps.map(({ number, bounds }) => (
            <mask key={number} id={`${id}-mask-${number}`} maskUnits="userSpaceOnUse" {...bounds}>
              <image href={`${assets}/bt4-step-${number}.svg`} preserveAspectRatio="none" {...bounds} />
            </mask>
          ))}
        </defs>

        <g className="bt4-part bt4-target" aria-hidden="true">
          <ellipse cx="67" cy="179" rx="57" ry="7.5" opacity=".63" fill={`url(#${id}-ground)`} />
          <ellipse cx="84" cy="179" rx="34" ry="3.3" fill={`url(#${id}-ground)`} />
          <image href={`${assets}/bt4-target.svg`} x="34" y="84" width="95" height="97.87" />
        </g>
        <g className="bt4-part bt4-arrow" aria-hidden="true">
          <image href={`${assets}/bt4-arrow.svg`} preserveAspectRatio="none"
            x="83.4" y="80.25" width="67.1" height="50.3" />
        </g>

        {steps.map(({ number, bounds, center, color, title, lines, short }, index) => (
          <g key={number} className="bt4-part bt4-step" role="img"
            aria-label={`${number}. ${title}. ${lines.join(' ')}`}
            style={{ '--bt4-index': index } as CSSProperties}>
            <g filter={`url(#${id}-soft)`} transform="translate(0 1.5)" opacity=".44">
              <rect {...bounds} mask={`url(#${id}-mask-${number})`} />
            </g>
            <g mask={`url(#${id}-mask-${number})`}>
              <rect {...bounds} fill={color} />
              <rect {...bounds} fill={`url(#${id}-light)`} />
            </g>
            <g transform={`translate(203 ${center})`}>
              <circle cy=".8" r="12.3" opacity=".36" filter={`url(#${id}-soft)`} />
              <BsCircleFill x="-12.1" y="-12.1" size={24.2} color="white" />
              <text className="bt4-number" y="5.6" transform="scale(.7 1)" fill={color}>{number}</text>
            </g>
            <g transform={`translate(259.5 ${center})`} fill="white">
              <text className="bt4-title" y="-4.4">{title.toUpperCase()}</text>
              <text className="bt4-copy">
                {lines.map((line, i) => <tspan key={line} x="0" y={.65 + i * 5.1}>{line}</tspan>)}
              </text>
              <text className="bt4-short" y="8.7">{short}</text>
            </g>
          </g>
        ))}
      </svg>
    </section>
  );
}
