'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LuChartNoAxesCombined, LuLightbulb, LuMessagesSquare, LuSearch } from 'react-icons/lu';
import { PiUsersThreeThin } from 'react-icons/pi';
import './paper-rolls.css';

const assets = '/assets/shapes/pr5-paper-rolls';
const paper = { width: 444, height: 107.6 };
const steps = [
  {
    number: '01', label: 'Khảo sát', color: '#f9ae1e',
    lines: [
      'Hỏi khách quanh khu phố về món bánh họ thích, mức giá',
      'họ thường trả và giờ họ ghé mua. Ghi lại những lựa chọn',
      'phổ biến nhất để lên thực đơn đầu tiên cho tiệm.',
    ],
    short: ['Tìm hiểu khách thích bánh gì', 'và thường mua vào giờ nào.'],
    icon: (
      <>
        <g transform="rotate(45 0 -4)">
          <LuSearch x="-18" y="-22" size={36} strokeWidth={.8} />
        </g>
        <path d="M-8 -2v-6m4 6v-10m4 10v-7m4 7v-4m4 4v-2M-2 6v12a2 2 0 0 0 4 0V6"
          fill="none" stroke="currentColor" />
      </>
    ),
  },
  {
    number: '02', label: 'Lập đội', color: '#58bde1',
    lines: [
      'Chia công việc theo từng ca. Một người chuẩn bị bột và',
      'nướng bánh, một người trông quầy, người còn lại nhận',
      'đơn và hẹn giờ giao với khách.',
    ],
    short: ['Chia ca làm bánh, bán hàng', 'và nhận đơn giao tận nơi.'],
    icon: <PiUsersThreeThin x="-22" y="-22" size={44} />,
  },
  {
    number: '03', label: 'Dự toán', color: '#f74f32',
    lines: [
      'Cộng chi phí bột, bơ, điện và công làm bánh cho mỗi mẻ.',
      'Chia tổng chi phí cho số bánh bán được để biết mỗi chiếc',
      'bánh cần bán với giá bao nhiêu để hòa vốn.',
    ],
    short: ['Tính tiền nguyên liệu và công', 'làm bánh cho từng mẻ.'],
    icon: <LuChartNoAxesCombined x="-18" y="-18" size={36} strokeWidth={.85} />,
  },
  {
    number: '04', label: 'Thử mẫu', color: '#49a1a2',
    lines: [
      'Làm hai mẻ bánh nhỏ với độ ngọt khác nhau. Mời khách',
      'nếm thử cả hai, sau đó ghi lại công thức được nhiều người',
      'yêu thích hơn để đưa vào thực đơn.',
    ],
    short: ['Mời khách nếm thử hai mẻ', 'bánh có độ ngọt khác nhau.'],
    icon: (
      <>
        <LuLightbulb x="-17" y="-15" size={34} strokeWidth={.8} />
        <path d="M0 -16v-4M-11 -4h-4M11 -4h4M-8 -13l-3 -3M8 -13l3 -3M-9 3l-3 3M9 3l3 3"
          stroke="currentColor" />
      </>
    ),
  },
  {
    number: '05', label: 'Góp ý', color: '#55586a',
    lines: [
      'Sau tuần đầu mở bán, hỏi khách điều họ thích nhất và',
      'điều họ muốn thay đổi. Dựa vào góp ý và số đơn thực tế',
      'để điều chỉnh lượng bánh nướng cho tuần sau.',
    ],
    short: ['Hỏi ý kiến khách sau tuần', 'đầu tiên mở bán.'],
    icon: (
      <>
        <LuMessagesSquare x="-22" y="-20" size={44} strokeWidth={.65} />
        <path d="M-14 -10h10M-14 -6h6M1 9V6m3 3V4m3 5V1m3 8V-1" stroke="currentColor" />
      </>
    ),
  },
] as const;

// Paint bottom to top so the base of each roll overlaps the opening below it.
const layers = steps.map((step, index) => ({ ...step, index })).reverse();

export default function PaperRolls({ id = 'pr5' }: { id?: string }) {
  const scene = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = scene.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // On a 414 × 736 screen the heading still peeks out below the target at scrollY = 0.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .3) setVisible(false);
      else if (entry.intersectionRatio >= .5) setVisible(true);
    }, { threshold: [.3, .5] });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pr5-paper-rolls" className="pr5-section">
      <noscript><style>{'.pr5-art[data-visible="false"] .pr5-part { opacity: 1 }'}</style></noscript>
      <svg className="pr5-art" ref={scene} viewBox="72 0 482 626" role="img"
        aria-labelledby={`${id}-title`} aria-describedby={`${id}-desc`} data-visible={visible}>
        <title id={`${id}-title`}>Kế hoạch kinh doanh của tiệm bánh</title>
        <desc id={`${id}-desc`}>
          {steps.map(s => `Bước ${s.number}, ${s.label}. ${s.lines.join(' ')}`).join(' ')}
        </desc>
        <defs>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" {...paper}>
            <image href={`${assets}/pr5-paper-mask.svg`} {...paper} />
          </mask>
          <clipPath id={`${id}-window`}>
            <rect x="73" y="23" width="372" height="72" />
          </clipPath>
          <linearGradient id={`${id}-curve`}>
            <stop stopColor="#3b2024" stopOpacity=".12" />
            <stop offset=".06" stopColor="white" stopOpacity=".13" />
            <stop offset=".34" stopColor="white" stopOpacity=".39" />
            <stop offset=".8" stopColor="white" stopOpacity=".09" />
            <stop offset="1" stopColor="#000" stopOpacity=".04" />
          </linearGradient>
          <linearGradient id={`${id}-inside`} x2="1" y2=".15">
            <stop stopOpacity=".4" />
            <stop offset="1" stopOpacity=".1" />
          </linearGradient>
          <linearGradient id={`${id}-seam`}>
            <stop stopColor="#241411" stopOpacity=".16" />
            <stop offset="1" stopColor="#241411" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${id}-ground`}>
            <stop stopOpacity=".35" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-soft`}>
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          <image id={`${id}-fold`} href={`${assets}/pr5-fold.svg`} {...paper} />
        </defs>

        <g className="pr5-heading" textAnchor="middle">
          <text x="313" y="54" fontSize="11.5">KẾ HOẠCH</text>
          <text x="313" y="71" fontSize="15.5">KINH DOANH</text>
          {steps.map(({ color, number }, index) => (
            <circle key={number} cx={289 + index * 11.4} cy="84" r="4.35" fill={color} />
          ))}
        </g>

        {layers.map(({ number, index, label, lines, short, icon, color }) => (
          <g key={number} className="pr5-row" transform={`translate(91 ${97.6 + index * 95})`}
            style={{ color, '--pr5-order': index } as CSSProperties}>
            {/* Move the printed sheet and fold together, at their natural widths. */}
            <g clipPath={`url(#${id}-window)`}>
              <g className="pr5-part pr5-sheet">
                <g mask={`url(#${id}-mask)`}>
                  <rect {...paper} fill="currentColor" />
                  <rect x="74" width="32" height="100" fill={`url(#${id}-seam)`} />
                  <use href={`#${id}-fold`} x="-1" y="1.4" opacity=".17" filter={`url(#${id}-soft)`} />
                  <use href={`#${id}-fold`} opacity=".24" />
                </g>
                <g className="pr5-print" fill="white">
                  <text className="pr5-detail" x="113" y="45">CHI TIẾT</text>
                  <text className="pr5-copy">
                    {lines.map((line, i) => <tspan key={line} x="113" y={58 + i * 9.5}>{line}</tspan>)}
                  </text>
                  <text className="pr5-short">
                    {short.map((line, i) => <tspan key={line} x="113" y={62 + i * 15}>{line}</tspan>)}
                  </text>
                  <g className="pr5-icon" transform="translate(369 59)" color="white">{icon}</g>
                </g>
              </g>
            </g>
            <g className="pr5-part pr5-roll">
              {index === steps.length - 1 && <ellipse cx="55" cy="100" rx="48" ry="15" fill={`url(#${id}-ground)`} />}
              <g mask={`url(#${id}-mask)`}>
                <rect width="74.5" height="108" fill="currentColor" />
                <rect width="74.5" height="108" fill={`url(#${id}-curve)`} />
                <ellipse cx="37" cy="10.8" rx="37.1" ry="10.8" fill="currentColor" />
                <ellipse cx="37" cy="10.8" rx="37.1" ry="10.8" fill={`url(#${id}-inside)`} />
              </g>
              <g className="pr5-label" fill="white" transform="translate(10 0)">
                <text y="48">BƯỚC</text>
                <text className="pr5-number" y="65">{number}</text>
                <text y="79">{label.toUpperCase()}</text>
              </g>
            </g>
          </g>
        ))}
      </svg>
    </section>
  );
}
