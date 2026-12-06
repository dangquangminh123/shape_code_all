'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { FaChartSimple, FaHouse, FaMagnifyingGlass, FaUserTie } from 'react-icons/fa6';
import { briefcaseGeometry } from './briefcase-geometry';
import './bc4-briefcase.css';

const panels = [
  { title: 'Đội ngũ', lines: ['Phân vai rõ', 'Phối hợp tốt'], icon: FaUserTie, top: '#3a9e9e', bottom: '#157e7e', ink: '#fff' },
  { title: 'Mục tiêu', lines: ['Đặt cột mốc', 'Đo tiến độ'], icon: FaChartSimple, top: '#ffcc39', bottom: '#f4b91e', ink: '#4a3000' },
  { title: 'Phân tích', lines: ['Đọc dữ liệu', 'Tìm điểm nghẽn'], icon: FaMagnifyingGlass, top: '#33788e', bottom: '#265e73', ink: '#fff' },
  { title: 'Vận hành', lines: ['Triển khai', 'Cải tiến đều'], icon: FaHouse, top: '#dc3d60', bottom: '#b82649', ink: '#fff' },
] as const;

const panelWidth = 100;
const panelStart = 106.5;
const panelStride = 104;
const seam = 'M106.5 349.5 Q312.5 437.5 518.5 349.5';
const seamTop = 341;
const seamHeight = 65;
const topOverlap = 2;

function VectorShape({
  part, x, y, width, height, fill, mirror = false,
}: {
  part: keyof typeof briefcaseGeometry;
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  mirror?: boolean;
}) {
  const { viewBox, paths } = briefcaseGeometry[part];
  return (
    <g transform={mirror ? `translate(${2 * x + width} 0) scale(-1 1)` : undefined}>
      <svg x={x} y={y} width={width} height={height} viewBox={viewBox} preserveAspectRatio="none">
        {paths.map(path => <path key={path} d={path} fill={fill} />)}
      </svg>
    </g>
  );
}

export default function Bc4Briefcase() {
  const id = useId();
  const artwork = useRef<HTMLButtonElement>(null);
  const [play, setPlay] = useState<number | null>(null);

  useEffect(() => {
    const node = artwork.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setPlay(current => current || 1);
      return;
    }
    setPlay(current => current ?? 0);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .2) return;
      setPlay(current => current || 1);
      observer.disconnect();
    }, { threshold: .2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bc4-section" aria-label="Chiếc cặp với bốn bước xây dựng dự án">
      <button className="bc4-replay" ref={artwork} type="button"
        aria-label="Phát lại hiệu ứng thả rơi chiếc cặp"
        onClick={() => setPlay(current => (current ?? 0) + 1)}>
        <svg key={play} className="bc4-artwork" viewBox="84 145 456 409"
          data-motion={play === null ? undefined : play ? 'playing' : 'waiting'}
          aria-hidden="true" focusable="false">
          <defs>
            <clipPath id={`${id}-seam-top`} clipPathUnits="userSpaceOnUse">
              <path d={`${seam} V${seamTop - topOverlap} H${panelStart} Z`} />
            </clipPath>
            <radialGradient id={`${id}-shadow`}>
              <stop stopColor="#263238" stopOpacity=".27" />
              <stop offset=".52" stopColor="#263238" stopOpacity=".16" />
              <stop offset="1" stopColor="#263238" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse className="bc4-shadow" cx="312.5" cy="521" rx="222" ry="24" fill={`url(#${id}-shadow)`} />

          <g className="bc4-face">
            <VectorShape part="handle" x={215} y={165.5} width={195} height={72} fill="#464b4d" />
            {panels.map(({ title, lines, icon: Icon, top, bottom, ink }, index) => {
              const x = panelStart + index * panelStride;
              const outer = index === 0 || index === panels.length - 1;
              const mirror = index >= 2;
              return (
                <g key={title}>
                  <VectorShape part={outer ? 'outerTop' : 'innerTop'} x={x} y={242}
                    width={panelWidth} height={outer ? 137.1 : 148} fill={top} mirror={mirror} />
                  <VectorShape part={outer ? 'outerBottom' : 'innerBottom'} x={x} y={outer ? 354 : 386.4}
                    width={panelWidth} height={outer ? 166.6 : 134.2} fill={bottom} mirror={mirror} />
                  {/* Smooth the joins between the supplied SVG pieces while keeping their outer contours. */}
                  <rect x={x} y={seamTop} width={panelWidth} height={seamHeight} fill={bottom} />
                  <rect x={x} y={seamTop - topOverlap} width={panelWidth} height={seamHeight + topOverlap} fill={top}
                    clipPath={`url(#${id}-seam-top)`} />
                  <Icon x={x + 38} y={302} size={24} color={index === 1 ? '#513500' : '#fff'} />
                  <text fill={ink} className="bc4-title" x={x + 10} y={431}>{title}</text>
                  <text fill={ink} className="bc4-description" x={x + 10} y={449}>
                    {lines.map((line, lineIndex) => (
                      <tspan key={line} x={x + 10} dy={lineIndex ? 15 : 0}>{line}</tspan>
                    ))}
                  </text>
                </g>
              );
            })}
            <path d={seam} fill="none" stroke="#fff" strokeWidth="6.5" />
          </g>
        </svg>
      </button>
      <ol className="bc4-visually-hidden">
        {panels.map(({ title, lines }) => <li key={title}>{title}. {lines.join('. ')}.</li>)}
      </ol>
    </section>
  );
}
