import type { CSSProperties } from 'react';
import { FaChessKnight, FaChessPawn, FaDollarSign, FaFlag, FaLocationDot, FaUser } from 'react-icons/fa6';
import './dart-ribbons.css';

const assets = '/assets/shapes/da4-dart-ribbons';
const strips = [
  {
    title: 'KHÁCH HÀNG', short: ['TÌM', 'KHÁCH'], color: '#b58bd7', light: '#dec8ef', shade: '#8951a4',
    lines: ['Hỏi khách vì sao họ', 'chọn cửa hàng và', 'mặt hàng nào họ', 'muốn mua thêm.'],
    icon: (
      <>
        <FaUser x="-27" y="-24" size={38} />
        {[[17, -6], [8, 14]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="10.5" fill="currentColor" stroke="white" strokeWidth="1.6" />
            <FaDollarSign x="-6.5" y="-6.5" size={13} color="white" />
          </g>
        ))}
      </>
    ),
  },
  {
    title: 'DOANH SỐ', short: ['ĐO', 'DOANH SỐ'], color: '#51bce7', light: '#c0e8fa', shade: '#0088ba',
    lines: ['Ghi số đơn mỗi ngày', 'và giá trị từng đơn', 'để biết sản phẩm', 'nào bán chạy nhất.'],
    icon: (
      <>
        <path fill="currentColor" d="M-18 18V8h10v10zm13 0V1H5v17zm13 0V-6h10v24z" />
        <path fill="currentColor" d="M-18 3Q-1 -5 8 -17L5 -19L15 -22L14 -12L11 -15Q0 0 -18 3Z" />
      </>
    ),
  },
  {
    title: 'CHIẾN LƯỢC', short: ['CHỌN', 'CÁCH BÁN'], color: '#9bcb00', light: '#dfef91', shade: '#709500',
    lines: ['Ghép hai món hay', 'được mua cùng nhau', 'và thử bán theo bộ', 'trong một tuần.'],
    icon: (
      <>
        <FaChessKnight x="-27" y="-23" size={41} />
        <FaChessPawn x="-6" y="-15" size={33} stroke="white" strokeWidth={21} />
      </>
    ),
  },
  {
    title: 'MỤC TIÊU', short: ['ĐẠT', 'MỤC TIÊU'], color: '#ffb900', light: '#ffe69b', shade: '#e68724',
    lines: ['So sánh doanh thu', 'với tuần trước để', 'xem cửa hàng đã', 'tăng được 10% chưa.'],
    icon: (
      <>
        <FaLocationDot x="-19" y="-9" size={32} />
        <circle cx="-3" cy="4" r="6.5" fill="#fff" />
        <FaFlag x="-6" y="-25" size={25} />
        <path stroke="currentColor" strokeWidth="2.4" d="M-4 -23V4" />
      </>
    ),
  },
] as const;

type Strip = typeof strips[number];
const rearLayers = strips.map((strip, index) => ({ strip, index })).reverse();
const ribbonSize = { width: 334, height: 510 };
const hexagon = '0,-30 26,-15 26,15 0,30 -26,15 -26,-15';

function PrintedStrip({ strip }: { strip: Strip }) {
  return (
    <>
      <g className="da4-icon" transform="translate(54 42)">
        <circle r="35.5" fill="white" stroke="#584232" strokeOpacity=".08" strokeWidth="2" />
        {strip.icon}
      </g>
      <g className="da4-copy" fill="white" transform="translate(54 182) rotate(-90)">
        <g className="da4-detail">
          <text x="-77" y="-21" fontSize="19" fontWeight="700">{strip.title}</text>
          <text x="-77" y="-1" fontSize="14.5">
            {strip.lines.map((line, i) => <tspan key={line} x="-77" dy={i ? 15 : 0}>{line}</tspan>)}
          </text>
        </g>
        <text className="da4-short" textAnchor="middle" fontWeight="700">
          <tspan x="0" y="-6">{strip.short[0]}</tspan>
          <tspan x="0" y="32">{strip.short[1]}</tspan>
        </text>
      </g>
    </>
  );
}

function Wrap({ strip, index, front }: { strip: Strip; index: number; front: boolean }) {
  return (
    <g transform={`translate(${433 + index * 126} 97)`}>
      <g className={front ? 'da4-wrap da4-front' : 'da4-wrap da4-back'} fill={strip.color}
        mask={`url(#da4-reveal-${index})`}>
        {front ? (
          <>
            <g mask="url(#da4-paper)">
              <path d="M116 510C208 511 151 343 241 343H324C244 343 298 510 212 510Z"
                fill={`url(#da4-gloss-${index})`} stroke="white" strokeWidth="3.5" strokeOpacity=".26" />
            </g>
            <g className="da4-badge" transform={`translate(${227 - 4 * index} 424)`}>
              <polygon points={hexagon} fill="#fff" stroke="#664737" strokeOpacity=".08" strokeWidth="2" />
              <text textAnchor="middle" y="17" fontWeight="700" fontSize="47" fill={strip.shade}>{index + 1}</text>
            </g>
          </>
        ) : (
          <>
            <g mask="url(#da4-paper)">
              <rect {...ribbonSize} />
              <rect {...ribbonSize} fill="url(#da4-curve)" />
              <rect className="da4-contrast" {...ribbonSize} fill="#301622" />
              <path d="M215 391L237 337H340V396Z" fill={strip.shade} />
            </g>
            <PrintedStrip strip={strip} />
          </>
        )}
      </g>
    </g>
  );
}

export default function DartRibbons() {
  return (
    <section id="da4-dart-ribbons" className="da4-section">
      <svg className="da4-art" viewBox="0 0 1797 980" role="img" aria-labelledby="da4-title" aria-describedby="da4-desc">
        <title id="da4-title">Bốn bước tăng doanh số cho cửa hàng</title>
        <desc id="da4-desc">
          {strips.map((s, i) => `Bước ${i + 1}, ${s.title}. ${s.lines.join(' ')}`).join(' ')}
        </desc>
        <defs>
          <mask id="da4-paper" maskUnits="userSpaceOnUse" x="0" y="0" {...ribbonSize}>
            <image href={`${assets}/da4-ribbon-mask.svg`} {...ribbonSize} />
          </mask>
          {/* Follow the tucked end over the shaft, around its underside, then up the printed strip.
              Both faces use the same moving mask so the fold stays continuous across the dart. */}
          {strips.map((strip, index) => (
            <mask key={strip.title} id={`da4-reveal-${index}`} maskUnits="userSpaceOnUse" x="0" y="0" {...ribbonSize}>
              <path className="da4-trace" style={{ '--da4-index': index } as CSSProperties}
                d="M379 418C357 379 332 360 288 360C211 360 242 486 158 486C96 486 54 389 54 284V40"
                pathLength="100" fill="none" stroke="white" strokeWidth="136" strokeLinecap="round" />
            </mask>
          ))}
          <radialGradient id="da4-shadow">
            <stop stopColor="#2e4543" stopOpacity=".115" />
            <stop offset=".65" stopColor="#44504e" stopOpacity=".055" />
            <stop offset="1" stopColor="#676c69" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="da4-curve" x2="0" y2="1">
            <stop offset=".58" stopColor="white" stopOpacity="0" />
            <stop offset=".73" stopColor="white" stopOpacity=".07" />
            <stop offset=".84" stopColor="#260a3c" stopOpacity=".38" />
            <stop offset=".9" stopColor="#230320" stopOpacity=".44" />
            <stop offset="1" stopColor="#4d2552" stopOpacity=".04" />
          </linearGradient>
          {strips.map((s, i) => (
            <linearGradient key={s.title} id={`da4-gloss-${i}`} x2="0" y2="1">
              <stop stopColor={s.color} />
              <stop offset=".235" stopColor={s.light} />
              <stop offset=".51" stopColor={s.color} />
              <stop offset="1" stopColor={s.shade} />
            </linearGradient>
          ))}
        </defs>

        <g className="da4-target">
          <ellipse cx="900" cy="861" rx="812" ry="46" fill="url(#da4-shadow)" />
          <image href={`${assets}/da4-target.svg`} x="1414" y="192" width="312" height="664" />
        </g>
        <g className="da4-heading" fill="#505052" transform="translate(968 259)">
          <text y="-6" fontWeight="700">4 BƯỚC</text>
          <text y="40" fontWeight="700" letterSpacing="1.4">TĂNG DOANH SỐ</text>
          <text y="76" fontSize="33" letterSpacing="1">CHO CỬA HÀNG</text>
          <path d="M17 101H218" fill="none" stroke="#d7ad92" strokeWidth="2" />
          {['#64d9be', '#ffda55', '#ffa756', '#ff8c98', '#c7a1d3', '#12c4d7'].map((color, i) => (
            <polygon key={color} points={hexagon} fill={color} transform={`translate(${17 + i * 40} 101) rotate(30) scale(.5)`} />
          ))}
        </g>
        {/* Draw the vertical strips behind the shaft, then the curls across its front. */}
        {rearLayers.map(({ strip, index }) => <Wrap key={strip.title} strip={strip} index={index} front={false} />)}
        <g className="da4-dart">
          <image href={`${assets}/da4-dart.svg`} x="72" y="343" width="1476" height="362" />
        </g>
        {strips.map((strip, index) => <Wrap key={strip.title} strip={strip} index={index} front />)}
      </svg>
    </section>
  );
}
