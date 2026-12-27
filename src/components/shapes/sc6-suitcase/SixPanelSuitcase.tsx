import { BsBriefcaseFill, BsGlobeEuropeAfricaFill, BsRocketFill } from 'react-icons/bs';
import { FaGear } from 'react-icons/fa6';
import { IoBulb } from 'react-icons/io5';
import { MdPsychology } from 'react-icons/md';
import './six-panel-suitcase.css';

const assets = '/assets/shapes/sc6-suitcase';
// Both suitcase designs use the same two source silhouettes.
const hardware = '/assets/shapes/sc4-suitcase';
const colors = {
  idea: '#83c441', strategy: '#00a88f', process: '#00acc3',
  goal: '#008ebe', business: '#0068b1', teamwork: '#452e91', trim: '#565553',
};

const panels = [
  {
    number: '01', title: 'IDEA', numberX: 338, numberY: 268, x: 431, y: 340, iconY: 496,
    lines: ['Ask your customers', 'which part of a task', 'slows them down.'],
    short: ['Ask customers', 'what slows', 'them down.'],
    icon: <>
      <IoBulb x={-21} y={-17} size={42} />
      <path d="M0 -24v5m-10-3 2 4m-10 2 4 3m-9 6 5 1m27-16-2 4m10 2-4 3m9 6-5 1" stroke="white" />
    </>,
  },
  {
    number: '02', title: 'STRATEGY', numberX: 624, numberY: 268, x: 717.5, y: 372, iconY: 520,
    lines: ['Choose the issue', 'that matters most', 'to your customers.'],
    short: ['Pick the issue', 'that matters', 'most to them.'],
    icon: <>
      <FaGear x={-23} y={-18} size={17} />
      <FaGear x={-5} y={-23} size={28} />
      <FaGear x={-20} y={0} size={23} />
      <g stroke={colors.strategy} strokeWidth="2">
        <circle cx="-14.5" cy="-9.5" r="4" />
        <circle cx="9" cy="-9" r="7" />
        <circle cx="-8.5" cy="11.5" r="5.5" />
      </g>
    </>,
  },
  {
    number: '03', title: 'PROCESS', numberX: 910, numberY: 268, x: 1003, y: 340, iconY: 496,
    lines: ['Build a prototype.', 'Watch people try it', 'and note any snags.'],
    short: ['Build a small', 'prototype and', 'test it early.'],
    icon: <BsGlobeEuropeAfricaFill x={-20} y={-20} size={40} />,
  },
  {
    number: '04', title: 'TEAMWORK', numberX: 901, numberY: 658, x: 988, y: 705, iconY: 839,
    lines: ['Give each task an', 'owner and agree on', 'a clear deadline.'],
    short: ['Give each task', 'an owner and', 'a deadline.'],
    icon: <BsBriefcaseFill x={-22.5} y={-22.5} size={45} />,
  },
  {
    number: '05', title: 'BUSINESS', numberX: 615, numberY: 680, x: 717.5, y: 740, iconY: 866,
    lines: ['Compare the cost', 'with the price that', 'buyers would pay.'],
    short: ['Check the cost', 'against what', 'buyers will pay.'],
    icon: <g transform="scale(-1 1)">
      <MdPsychology x={-25} y={-25} size={50} />
      <circle cx="2.3" cy="-5" r="9" stroke={colors.business} strokeWidth="2" fill="none" />
    </g>,
  },
  {
    number: '06', title: 'GOAL', numberX: 359, numberY: 630, x: 442, y: 698, iconY: 839,
    lines: ['Measure how much', 'time people save on', 'each task they do.'],
    short: ['Measure how', 'much time', 'people save.'],
    icon: <g transform="scale(.56 1)"><BsRocketFill x={-26} y={-26} size={52} /></g>,
  },
] as const;

// Overlap the masks slightly. A single fill per row keeps seams closed at fractional scales.
function PanelRow({ id, side, middle, fills }: {
  id: 'flap' | 'base';
  side: [number, number, number, number];
  middle: [number, number, number, number];
  fills: [string, string, string];
}) {
  const [x, y, width, height] = side;
  const [mx, my, mw, mh] = middle;
  const bounds = { x, y, width: 1435 - x * 2, height: my + mh - y };
  const left = (574.5 - x) / bounds.width;
  const right = 1 - left;
  const mask = `sc6-${id}`;
  return (
    <>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" {...bounds}>
          <image id={`${mask}-side`} href={`${assets}/${mask}-side.svg`} x={x} y={y} width={width} height={height} preserveAspectRatio="none" />
          <use href={`#${mask}-side`} transform="translate(1435 0) scale(-1 1)" />
          <image href={`${assets}/${mask}-middle.svg`} x={mx} y={my} width={mw} height={mh} preserveAspectRatio="none" />
        </mask>
        <linearGradient id={`${mask}-colors`}>
          <stop offset={left} stopColor={fills[0]} />
          <stop offset={left} stopColor={fills[1]} />
          <stop offset={right} stopColor={fills[1]} />
          <stop offset={right} stopColor={fills[2]} />
        </linearGradient>
      </defs>
      <rect {...bounds} fill={`url(#${mask}-colors)`} mask={`url(#${mask})`} />
    </>
  );
}

export default function SixPanelSuitcase() {
  return (
    <section id="sc6-suitcase" className="sc6-section">
      <svg className="sc6-art" viewBox="253 0 929 980" role="img" aria-labelledby="sc6-title" aria-describedby="sc6-description">
        <title id="sc6-title">Vali sáu ngăn</title>
        <desc id="sc6-description" lang="en">{panels.map(p => `${p.number}. ${p.title}. ${p.lines.join(' ')}`).join(' ')}</desc>
        <defs>
          <mask id="sc6-handle" maskUnits="userSpaceOnUse" x="566.5" y="76" width="302" height="134">
            <image href={`${hardware}/sc4-handle.svg`} x="566.5" y="76" width="302" height="133.5" preserveAspectRatio="none" />
          </mask>
          <mask id="sc6-buckle" maskUnits="userSpaceOnUse" x="661" y="587" width="113" height="103">
            <image href={`${hardware}/sc4-buckle.svg`} x="661" y="587.5" width="113" height="102" preserveAspectRatio="none" />
          </mask>
        </defs>

        <g className="sc6-drop">
          <rect className="sc6-handle" x="566.5" y="76" width="302" height="134" fill={colors.trim} mask="url(#sc6-handle)" />
          <g className="sc6-case">
            <PanelRow id="flap" side={[289, 213.5, 287, 386]} middle={[573, 213.5, 289, 403.5]}
              fills={[colors.idea, colors.strategy, colors.process]} />
            <PanelRow id="base" side={[318.5, 552.5, 258, 351]} middle={[572.5, 614.5, 290, 289]}
              fills={[colors.goal, colors.business, colors.teamwork]} />
            <rect x="652" y="576" width="131" height="123" rx="11" fill="white" />
            <rect x="661" y="587" width="113" height="103" fill={colors.trim} mask="url(#sc6-buckle)" />

            {panels.map(({ number, title, lines, short, x, y, numberX, numberY, iconY, icon }) => (
              <g className="sc6-panel" key={number} fill="white" color="white" textAnchor="middle" lang="en">
                <text className="sc6-number" x={numberX} y={numberY}>{number}</text>
                <text className="sc6-heading" x={x} y={y}>{title}</text>
                {[lines, short].map((copy, index) => (
                  <text key={index} className={index ? 'sc6-short' : 'sc6-copy'} x={x} y={y + 36}>
                    {copy.map((line, i) => (
                      <tspan key={line} x={x} dy={i ? (index ? '1.02em' : '1.07em') : 0}>{line}</tspan>
                    ))}
                  </text>
                ))}
                <g className="sc6-icon" transform={`translate(${x} ${iconY})`}>{icon}</g>
              </g>
            ))}
          </g>
        </g>
      </svg>
    </section>
  );
}
