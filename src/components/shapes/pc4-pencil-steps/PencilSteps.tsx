import type { CSSProperties } from 'react';
import { FaGears, FaLightbulb, FaMagnifyingGlass } from 'react-icons/fa6';
import { IoIosPerson } from 'react-icons/io';
import './pencil-steps.css';

const assets = '/assets/shapes/pc4-pencil-steps';
const barrel = { x: 217, y: 56, width: 277.8, height: 325.8 };
const point = { x: 199.3, y: 329.2, width: 84, height: 102.5 };

// Cross-sections run from the pencil point up to the cap. Each pair bounds
// a separate block, with the inner two vertices marking the facet edges.
const joints = [
  [[211, 326], [227, 339], [265, 368], [296, 390]],
  [[267, 254.5], [285, 263], [323, 291.5], [349, 314.5]],
  [[317, 188.5], [340, 193.5], [378.5, 219.5], [400, 248]],
  [[366, 123], [393, 124], [431, 150.5], [449, 181]],
  [[411, 58], [448, 53], [485, 78], [502, 112]],
];

const steps = [
  {
    title: 'THÀNH CÔNG',
    lines: ['Đếm số khách quay lại và', 'so sánh doanh thu của quán', 'trước và sau khi đổi thực đơn.'],
    short: ['Đo số khách', 'quay trở lại.'],
    x: 288, y: 302.25, width: 340, textX: 359, iconX: 552, side: 'right',
    paper: ['#055a70', '#1b9dc1'], faces: ['#5adff1', '#40bbde', '#22748e'],
    icon: (
      <>
        <IoIosPerson x="-25" y="-42" size={70} />
        <path fill="currentColor" d="M4 -4H17Q17 3 24 4L30 5Q36 6 37 14L39 25Q11 39 -20 25L-18 12Q-17 5 -6 4Q4 4 4 -4" />
        <g transform="rotate(-18 -16 0)">
          <FaLightbulb x="-34" y="-15" size={35} />
        </g>
        {[-126, -102, -78, -54, -30, -6, 18, 42].map(angle => (
          <path key={angle} transform={`translate(-18 -3) rotate(${angle})`} d="M0 -16V-20"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        ))}
      </>
    ),
  },
  {
    title: 'GIẢI PHÁP',
    lines: ['Bán thử bộ bánh và cà phê', 'vào buổi sáng để khách chọn', 'nhanh hơn khi đi làm.'],
    short: ['Bán bánh kèm', 'cà phê sáng.'],
    x: -14, y: 190, width: 338, textX: 112, iconX: 65, side: 'left',
    paper: ['#f74930', '#9c2413'], faces: ['#ff635f', '#ee4444', '#bd2622'],
    icon: (
      <>
        {[[-21, -15], [22, -17], [4, 17]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <IoIosPerson x="-16" y="-17" size={32} />
            <path d="M-3 -1H3Q3 4 10 4Q13 4 13 12Q0 18 -13 12Q-13 4 -10 4Q-3 4 -3 -1" />
          </g>
        ))}
        {[0, 120, 240].map(angle => (
          <path key={angle} transform={`rotate(${angle}) scale(.88 1)`} fill="currentColor"
            d="M-13 -25Q-4 -36 9 -30L11 -33L13 -25L5 -25L7 -27Q-2 -31 -13 -25Z" />
        ))}
      </>
    ),
  },
  {
    title: 'NGHIÊN CỨU',
    lines: ['Hỏi khách về món bánh họ', 'thích, mức giá và thời điểm', 'họ thường ghé quán.'],
    short: ['Hỏi khách về', 'món yêu thích.'],
    x: 392.5, y: 166.3, width: 327.5, textX: 465, iconX: 651, side: 'right',
    paper: ['#a48900', '#ffe200'], faces: ['#fcf85a', '#f8e845', '#cbae21'],
    icon: (
      <>
        <IoIosPerson x="-43" y="-40" size={68} />
        <path d="M-16 -4H-2Q-2 4 6 5Q16 6 16 21Q-10 33 -36 21Q-36 6 -28 6Q-16 5 -16 -4" />
        <path d="M-18 3L-10 10L0 3L-11 20Z" fill="#efcb03" />
        <g transform="rotate(73 19 4)">
          <FaMagnifyingGlass x="0" y="-15" size={38} />
        </g>
        <path d="M21 14L9 36" stroke="currentColor" strokeWidth="4" />
        <circle cx="21" cy="15" r="8" fill="#f7d703" stroke="currentColor" strokeWidth="2.5" />
      </>
    ),
  },
  {
    title: 'TIẾP THỊ',
    lines: ['Giới thiệu món bánh mới', 'qua hình ảnh và lời mời dùng', 'thử ngay tại quán.'],
    short: ['Mời khách thử', 'món bánh mới.'],
    x: 65, y: 61.5, width: 357, textX: 190, iconX: 144, side: 'left',
    paper: ['#a5d231', '#64821b'], faces: ['#bdf15b', '#88d840', '#519921'],
    icon: (
      <>
        <IoIosPerson x="-26" y="-17" size={51} color="#111" />
        <path fill="#111" d="M-5 11H4Q4 16 13 16L17 27Q0 37 -20 27L-17 17Q-5 16 -5 11" />
        <path d="M-7 14L-1 16L6 14L0 32Z" fill="#9bbc38" />
        <path fill="#111" d="M-5 13L-1 15L3 13V18L-1 16L-5 18Z" />
        <g fill="currentColor">
          <circle cx="-23" cy="4" r="12" />
          <circle cx="-10" cy="-19" r="9.5" />
          <circle cx="14" cy="-16" r="9.5" />
          <circle cx="24" cy="7" r="11.5" />
        </g>
        <FaGears x="-16" y="-25" size={12} color="#8eb42e" />
      </>
    ),
  },
] as const;

function PencilBlock({ index }: { index: number }) {
  const [light, face, dark] = steps[index].faces;
  const lower = joints[index];
  // Extend the join by a fraction of a pixel to avoid a white seam at small sizes.
  const upper = joints[index + 1].map(([x, y]) => [x, y - .75]);
  return (
    <g className="pc4-block" style={{ '--pc4-order': index } as CSSProperties}>
      <g mask="url(#pc4-barrel)">
        <polygon fill={face} points={[...lower, ...upper.slice().reverse()].join(' ')} />
        <polygon fill={light} points={[lower[0], lower[1], upper[1], upper[0]].join(' ')} />
        <polygon fill={dark} points={[lower[2], lower[3], upper[3], upper[2]].join(' ')} />
      </g>
    </g>
  );
}

export default function PencilSteps() {
  return (
    <section className="pc4-section" id="pc4-pencil-steps">
      <svg className="pc4-art" viewBox="0 0 750 500" role="img" aria-labelledby="pc4-title" aria-describedby="pc4-desc">
        <title id="pc4-title">Bút chì bốn màu và chiến lược kinh doanh của quán cà phê</title>
        <desc id="pc4-desc">{steps.map(s => `${s.title}. ${s.lines.join(' ')}`).reverse().join(' ')}</desc>
        <defs>
          <mask id="pc4-barrel" maskUnits="userSpaceOnUse" {...barrel}>
            <image href={`${assets}/pc4-barrel.svg`} {...barrel} />
          </mask>
          <mask id="pc4-point" maskUnits="userSpaceOnUse" {...point}>
            <image href={`${assets}/pc4-point.svg`} {...point} />
          </mask>
          <radialGradient id="pc4-shadow">
            <stop stopOpacity=".42" />
            <stop offset=".67" stopOpacity=".27" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pc4-wood" gradientUnits="userSpaceOnUse" x1="209" y1="373" x2="254" y2="403">
            <stop stopColor="#eee8e1" />
            <stop offset=".18" stopColor="#fffaf4" />
            <stop offset=".66" stopColor="#f1e3d1" />
            <stop offset="1" stopColor="#bb9b74" />
          </linearGradient>
          <linearGradient id="pc4-lead" gradientUnits="userSpaceOnUse" x1="202" y1="414" x2="215" y2="423">
            <stop stopColor="#b4b4bc" />
            <stop offset=".6" stopColor="#777780" />
            <stop offset="1" stopColor="#33323a" />
          </linearGradient>
          {steps.map(({ side, width, title }, i) => (
            <mask key={title} id={`pc4-tab-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height="78">
              <image href={`${assets}/pc4-${side}.svg`} width={width} height="78" preserveAspectRatio="none" />
            </mask>
          ))}
          {steps.map(({ title, paper }, i) => (
            <linearGradient key={title} id={`pc4-tint-${i}`}>
              <stop stopColor={paper[0]} />
              <stop offset="1" stopColor={paper[1]} />
            </linearGradient>
          ))}
        </defs>

        <ellipse className="pc4-shadow" cx="270" cy="434" rx="108" ry="10" fill="url(#pc4-shadow)" />
        {steps.map(({ title, x, y, width, side, textX, iconX, icon, lines, short }, i) => (
          <g key={title} transform={`translate(${x} ${y})`}>
            <g className={`pc4-tab pc4-${side}`} style={{ '--pc4-order': i } as CSSProperties} fill="white">
              <rect width={width} height="78" fill={`url(#pc4-tint-${i})`} mask={`url(#pc4-tab-${i})`} />
              <g className="pc4-label" transform={`translate(${textX - x} 0)`}>
                <text className="pc4-title" x="1" y="21">{title}</text>
                <text className="pc4-copy" y="40">
                  {lines.map((line, row) => <tspan key={line} x="0" dy={row ? 13 : 0}>{line}</tspan>)}
                </text>
                <text className="pc4-short" y="46">
                  <tspan x="0">{short[0]}</tspan><tspan x="0" dy="19">{short[1]}</tspan>
                </text>
              </g>
              <g className="pc4-icon" transform={`translate(${iconX - x} 39)`} color="white">{icon}</g>
            </g>
          </g>
        ))}
        <g className="pc4-nib">
          <g mask="url(#pc4-point)">
            <rect {...point} fill="url(#pc4-wood)" />
            <path d="M196 398Q212 416 231 421L198 438Z" fill="url(#pc4-lead)" />
          </g>
        </g>
        {steps.map(({ title }, i) => <PencilBlock key={title} index={i} />)}
        <g className="pc4-heading" textAnchor="end" fill="#555">
          <text x="748" y="38" fontSize="23" letterSpacing="3.8">CHIẾN LƯỢC</text>
          <text x="748" y="62" fontSize="16" letterSpacing="3.2">KINH DOANH</text>
        </g>
      </svg>
    </section>
  );
}
