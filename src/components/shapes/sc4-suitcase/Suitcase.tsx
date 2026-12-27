import { BsRocketFill } from 'react-icons/bs';
import { FaGear } from 'react-icons/fa6';
import { IoBulb } from 'react-icons/io5';
import { MdPsychology } from 'react-icons/md';
import './suitcase.css';

const assets = '/assets/shapes/sc4-suitcase';
const colors = { idea: '#ef1e39', strategy: '#f89e1d', business: '#79bf45', goal: '#0097a4', trim: '#004b6a' };
const panels = [
  {
    number: '01', title: 'IDEA', x: 344, numberX: 219, top: false,
    lines: ['Find a real problem', 'worth solving and', 'ask who faces it.'],
    icon: (
      <g>
        <IoBulb x={469} y={828} size={42} />
        <path d="M490 822v5m-9-3 2 4m-10 2 4 3m-9 5 5 1m26-15-2 4m10 2-4 3m9 5-5 1" stroke="currentColor" />
      </g>
    ),
  },
  {
    number: '02', title: 'STRATEGY', x: 337, numberX: 210, top: true,
    lines: ['Choose a direction', 'and decide which', 'idea to test first.'],
    icon: (
      <g>
        <FaGear x={439} y={503} size={17} />
        <FaGear x={456} y={498} size={28} />
        <FaGear x={441} y={521} size={23} />
        <g stroke={colors.strategy} strokeWidth="2">
          <circle cx="447.5" cy="511.5" r="4" />
          <circle cx="470" cy="512" r="7" />
          <circle cx="452.5" cy="532.5" r="5.5" />
        </g>
      </g>
    ),
  },
  {
    number: '03', title: 'BUSINESS', x: 752, numberX: 879, top: true,
    lines: ['Turn a proven idea', 'into a service that', 'people want to buy.'],
    icon: (
      <g transform="translate(631 521) scale(-1 1)">
        <MdPsychology x={-27.5} y={-27.5} size={55} />
        <circle cx="2.3" cy="-5.7" r="10" stroke={colors.business} strokeWidth="2" fill="none" />
      </g>
    ),
  },
  {
    number: '04', title: 'GOAL', x: 745, numberX: 871, top: false,
    lines: ['Set a clear target.', 'Track progress and', 'learn as you go.'],
    icon: <g transform="translate(599 845) scale(.68 1)"><BsRocketFill x={-20} y={-20} size={40} /></g>,
  },
] as const;

export default function Suitcase() {
  return (
    <section id="sc4-suitcase" className="sc4-section">
      <svg className="sc4-art" viewBox="0 0 1089 980" role="img" aria-labelledby="sc4-title" aria-describedby="sc4-description">
        <title id="sc4-title">Vali bốn ngăn</title>
        <desc id="sc4-description" lang="en">{panels.map(p => `${p.number}. ${p.title}. ${p.lines.join(' ')}`).join(' ')}</desc>
        <defs>
          <mask id="sc4-handle" maskUnits="userSpaceOnUse" x="398" y="89" width="293" height="130">
            <image href={`${assets}/sc4-handle.svg`} x="398" y="89" width="293" height="129" preserveAspectRatio="none" />
          </mask>
          <mask id="sc4-flap" maskUnits="userSpaceOnUse" x="129" y="222" width="831" height="391">
            <image href={`${assets}/sc4-flap.svg`} x="129" y="222" width="416" height="391" preserveAspectRatio="none" />
            <image href={`${assets}/sc4-flap.svg`} x="129" y="222" width="416" height="391" preserveAspectRatio="none"
              transform="translate(1089 0) scale(-1 1)" />
          </mask>
          <mask id="sc4-buckle" maskUnits="userSpaceOnUse" x="490" y="584" width="109" height="99">
            <image href={`${assets}/sc4-buckle.svg`} x="490" y="584.5" width="109" height="98" preserveAspectRatio="none" />
          </mask>
          {/* A single fill for each pair keeps the center seam closed at fractional zoom. */}
          <linearGradient id="sc4-top">
            <stop offset=".5" stopColor={colors.strategy} />
            <stop offset=".5" stopColor={colors.business} />
          </linearGradient>
          <linearGradient id="sc4-bottom">
            <stop offset=".5" stopColor={colors.idea} />
            <stop offset=".5" stopColor={colors.goal} />
          </linearGradient>
        </defs>

        <g className="sc4-case">
          <rect x="398" y="89" width="293" height="129" fill={colors.trim} mask="url(#sc4-handle)" />
          <path fill="url(#sc4-bottom)" d="M157.5 550.5 544.5 645 931.5 550.5V854
            Q931.5 881 899 890.5H190Q157.5 881 157.5 854Z" />
          <rect x="129" y="222" width="831" height="391" fill="url(#sc4-top)" mask="url(#sc4-flap)" />
          <rect x="481" y="573.5" width="127" height="119" rx="11" fill="white" />
          <rect x="490" y="584.5" width="109" height="98" fill={colors.trim} mask="url(#sc4-buckle)" />

          {panels.map(({ number, title, lines, top, x, numberX, icon }) => (
            <g className="sc4-panel" key={number} fill="white" color="white" textAnchor="middle" lang="en">
              <text className="sc4-number" x={numberX} y={top ? 302 : 626}>{number}</text>
              <text className="sc4-heading" x={x} y={top ? 377 : 703}>{title}</text>
              <text className="sc4-body" x={x} y={top ? 413 : 739}>
                {lines.map((line, i) => <tspan key={line} x={x} dy={i ? '1.07em' : 0}>{line}</tspan>)}
              </text>
              <g className="sc4-icon">{icon}</g>
            </g>
          ))}
        </g>
      </svg>
    </section>
  );
}
