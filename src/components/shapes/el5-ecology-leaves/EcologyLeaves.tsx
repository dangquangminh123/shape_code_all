'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { FaRecycle, FaSeedling } from 'react-icons/fa6';
import { GiWindTurbine } from 'react-icons/gi';
import { MdElectricCar } from 'react-icons/md';
import { TbHomeEco } from 'react-icons/tb';
import { fitContour, foliage, leaf } from './ecology-contours';
import './ecology-leaves.css';

const leaves = [
  {
    x: 28, y: 22, color: '#263f2b', icon: TbHomeEco, iconY: 94, title: 'Nhà xanh',
    top: ['Tận dụng ánh sáng tự nhiên,', 'giảm điện năng và làm', 'không gian thêm dễ chịu.'],
    bottom: ['Mở cửa đón gió khi trời mát. Tắt thiết bị', 'khi rời phòng và chọn đèn tiết kiệm điện', 'cho những góc sinh hoạt thường ngày.'],
    short: ['Tiết kiệm điện', 'Đón gió, đón nắng'],
  },
  {
    x: 510, y: 22, color: '#155634', icon: MdElectricCar, iconY: 100, title: 'Xe điện',
    top: ['Chọn cách di chuyển phù hợp', 'để dành thêm không gian', 'cho đường phố và cây xanh.'],
    bottom: ['Ưu tiên đi bộ hoặc đạp xe ở quãng ngắn.', 'Gộp các điểm đến trong một chuyến', 'và dùng phương tiện công cộng khi tiện.'],
    short: ['Đi lại xanh', 'Gộp các chuyến đi'],
  },
  {
    x: 1023, y: 22, color: '#728a42', icon: FaSeedling, iconY: 117, title: 'Gieo mầm',
    top: ['Bắt đầu với vài chậu cây', 'hợp ánh sáng và điều kiện', 'của góc nhà bạn.'],
    bottom: ['Gieo hạt theo mùa, tưới vào lúc trời mát', 'và giữ đất đủ ẩm. Tận dụng chậu cũ', 'để trồng rau thơm hoặc cây bản địa.'],
    short: ['Trồng cây', 'Gieo hạt theo mùa'],
  },
  {
    x: 309, y: 386, color: '#118344', icon: GiWindTurbine, iconY: 103, title: 'Sức gió',
    top: ['Gió có thể làm quay tuabin', 'để tạo điện từ một nguồn', 'năng lượng tái tạo.'],
    bottom: ['Dùng năng lượng hiệu quả mỗi ngày.', 'Khi tìm hiểu về điện gió, hãy xem cách', 'địa hình và mùa làm thay đổi hướng gió.'],
    short: ['Điện từ gió', 'Dùng điện hợp lý'],
  },
  {
    x: 790, y: 386, color: '#789c2e', icon: FaRecycle, iconY: 105, title: 'Tái chế',
    top: ['Tách giấy, lon và chai', 'theo hướng dẫn của điểm', 'thu gom tại nơi bạn sống.'],
    bottom: ['Ưu tiên dùng lại vật dụng còn tốt.', 'Giữ đồ tái chế sạch và khô trước khi', 'đưa đến đúng điểm thu gom.'],
    short: ['Dùng lại đồ', 'Tách giấy, lon, chai'],
  },
] as const;

const outline = 'M187 101H305C393 101 465 170 465 250V320H406L365 372L326 320H219C152 320 104 281 77 223';
const largeFit = fitContour(leaf.bounds, 0, 0, 240, 236);
const smallFit = fitContour(foliage.bounds, 211, 288, 83, 55);
const sideFit = fitContour(foliage.bounds, -34, -20, 68, 41);

function breeze(card: SVGGElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const foliage = Array.from(card.querySelectorAll<SVGGElement>('.el5-sway'));
  if (!foliage[0]?.animate || foliage[0].getAnimations?.().length) return;

  foliage.forEach((part, index) => {
    const angle = index === 0 ? -4 : index === 1 ? 6 : -7;
    part.animate([
      { offset: 0, transform: 'rotate(0) skewX(0)', easing: 'ease-out' },
      { offset: .2, transform: `rotate(${angle}deg) skewX(${angle * .7}deg)`, easing: 'ease-in-out' },
      { offset: .48, transform: `rotate(${angle * -.62}deg) skewX(${angle * -.44}deg)`, easing: 'ease-in-out' },
      { offset: .72, transform: `rotate(${angle * .31}deg) skewX(${angle * .18}deg)`, easing: 'ease-in-out' },
      { offset: 1, transform: 'rotate(0) skewX(0)' },
    ], { duration: 1800, delay: index * 60 });
  });
}

export default function EcologyLeaves() {
  const id = useId();
  const art = useRef<SVGSVGElement>(null);
  const [entered, setEntered] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const node = art.current;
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

  const current = selected === null ? null : leaves[selected];

  function activate(card: SVGGElement, index: number) {
    breeze(card);
    setSelected(index);
  }

  return (
    <section className="el5-section" aria-label="Năm bước sống xanh">
      <noscript><style>{'.el5-art[data-motion="waiting"] .el5-arrival { opacity: 1 }'}</style></noscript>
      <svg ref={art} className="el5-art" viewBox="0 0 1560 780" data-motion={entered ? 'entering' : 'waiting'}>
        <defs>
          <path id={`${id}-leaf`} d={leaf.path} />
          <path id={`${id}-foliage`} d={foliage.path} />
          <linearGradient id={`${id}-badge-ring`} x1="0" x2="1" y1="1" y2="0">
            <stop stopColor="#117566" />
            <stop offset="1" stopColor="#9eb449" />
          </linearGradient>
          <linearGradient id={`${id}-badge-face`} x1="0" x2="1" y1="1" y2="0">
            <stop stopColor="#e6eee8" />
            <stop offset=".64" stopColor="#fcfefa" />
          </linearGradient>
        </defs>
        {leaves.map(({ x, y, color, icon: Icon, iconY, title, top, bottom, short }, index) => (
          <g key={title} transform={`translate(${x} ${y})`}>
            <g className="el5-card" role="button" tabIndex={0}
              aria-label={`Bước ${index + 1}, ${title}. ${top.join(' ')} ${bottom.join(' ')}`}
              style={{ '--el5-delay': `${index * 130}ms` } as CSSProperties}
              onPointerEnter={event => { if (event.pointerType === 'mouse') breeze(event.currentTarget); }}
              onClick={event => activate(event.currentTarget, index)}
              onKeyDown={event => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                if (!event.repeat) activate(event.currentTarget, index);
              }}>
              <g aria-hidden="true" className="el5-arrival el5-copy-arrival">
                <path d={`${outline}Z`} fill="#fff" />
                <path className="el5-frame" d={outline} stroke="#197853" strokeWidth="5.5"
                  strokeLinejoin="round" strokeLinecap="round" fill="none" />
                <g className="el5-badge">
                  <circle cx="272" cy="81" r="33" fill={`url(#${id}-badge-face)`}
                    stroke={`url(#${id}-badge-ring)`} strokeWidth="4" />
                  <text className="el5-step" x="272" y="67" textAnchor="middle">BƯỚC</text>
                  <text className="el5-number" x="272" y="96" textAnchor="middle"
                    textLength="31" lengthAdjust="spacingAndGlyphs">0{index + 1}</text>
                </g>
                <text className="el5-title" x="238" y="153">{title}</text>
                <g className="el5-copy">
                  <text>{top.map((line, i) => <tspan key={line} x="238" y={178 + i * 15}>{line}</tspan>)}</text>
                  <text>{bottom.map((line, i) => <tspan key={line} x="193" y={230 + i * 16}>{line}</tspan>)}</text>
                </g>
                <text className="el5-short">
                  <tspan x="238" y="186">{short[0]}</tspan>
                  <tspan x="193" y="241">{short[1]}</tspan>
                </text>
              </g>
              <g className="el5-arrival el5-leaf-arrival">
                <g className="el5-sway el5-leaf" aria-hidden="true">
                  <use href={`#${id}-leaf`} transform={largeFit} fill={color} />
                  <Icon x={46} y={iconY} size={89} color="#fbfff5" />
                </g>
              </g>
              <g className="el5-arrival el5-foliage-arrival">
                <g className="el5-sway el5-foliage" aria-hidden="true">
                  <use href={`#${id}-foliage`} transform={smallFit} fill={color} />
                </g>
              </g>
              <g transform="translate(474 281) rotate(-31)">
                <g className="el5-arrival el5-foliage-arrival el5-edge-arrival">
                  <g className="el5-sway el5-foliage" aria-hidden="true">
                    <use href={`#${id}-foliage`} transform={sideFit} fill={color} />
                  </g>
                </g>
              </g>
            </g>
          </g>
        ))}
      </svg>

      <div className="el5-mobile-detail" aria-live="polite">
        {current && (
          <article style={{ borderColor: current.color }}>
            <h2>{current.title}</h2>
            <p>{current.top.join(' ')} {current.bottom.join(' ')}</p>
          </article>
        )}
      </div>
    </section>
  );
}
