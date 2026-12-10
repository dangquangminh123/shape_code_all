'use client';

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import {
  artboard, bottleCenter, drop, lowerBottle, lowerFit, placeContour, ribbon, rowHeight, upperBottle, upperFit,
} from './water-bottle-geometry';
import { waterSteps } from './water-bottle-steps';
import './wb4-water-bottle.css';

const viewBox = `${artboard.x} ${artboard.y} ${artboard.width} ${artboard.height}`;
const waterEdge = 'M45-14 C121-39 192 9 268-13 S413-36 490-14 S634 10 710-14 S856-38 932-14 S1077 8 1153-14 S1300-37 1424-14';
const inlet = 'M741 28C726 123 762 233 741 348S730 489 741 574S754 721 741 884';
const currents = [
  'M720 143C735 199 648 226 669 296S741 377 685 466S661 555 696 619S744 720 682 787Q671 821 721 870',
  'M763 139C738 201 837 230 813 313S753 394 800 475S824 572 790 630S750 724 805 791Q816 828 768 874',
];
const flowDuration = 1700;

export default function Wb4WaterBottle() {
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const lastFlow = useRef(-Infinity);
  const [entered, setEntered] = useState(false);
  const [flow, setFlow] = useState(0);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .24) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: .24 });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function startFlow() {
    const now = performance.now();
    if (now - lastFlow.current < flowDuration) return;
    lastFlow.current = now;
    setFlow(previous => previous + 1);
  }

  return (
    <section ref={section} className="wb4-section" aria-label="Bốn bước giữ gìn nguồn nước">
      <noscript><style>{'.wb4-art[data-water="waiting"] > .wb4-filled { opacity: 1 }'}</style></noscript>
      <div className="wb4-stage">
        <svg className="wb4-art" data-water={entered ? 'entering' : 'waiting'} viewBox={viewBox}
          aria-hidden="true" focusable="false">
          <defs>
            <path id={`${id}-drop`} d={drop.path} />
            <path id={`${id}-ribbon`} d={ribbon.path} />
            <path id={`${id}-upper`} d={upperBottle.path} transform={upperFit} />
            <path id={`${id}-lower`} d={lowerBottle.path} transform={lowerFit} />
            <clipPath id={`${id}-bottle`}>
              <use href={`#${id}-upper`} />
              <use href={`#${id}-lower`} />
            </clipPath>
            <clipPath id={`${id}-rising-water`}>
              <path className="wb4-water-level" d={`${waterEdge}V940H45Z`} />
            </clipPath>
            <clipPath id={`${id}-above-water`}>
              <rect className="wb4-stream-window" x="678" width="126" height="920" />
            </clipPath>
            <linearGradient id={`${id}-glass`} x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#021d36" stopOpacity=".16" />
              <stop offset=".18" stopColor="#fff" stopOpacity=".14" />
              <stop offset=".58" stopColor="#fff" stopOpacity=".035" />
              <stop offset="1" stopColor="#021d36" stopOpacity=".14" />
            </linearGradient>
            <linearGradient id={`${id}-current`} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#c9f9ff" stopOpacity="0" />
              <stop offset=".22" stopColor="#a9f0ff" stopOpacity=".55" />
              <stop offset=".72" stopColor="#7cd9fa" stopOpacity=".6" />
              <stop offset="1" stopColor="#a9f0ff" stopOpacity="0" />
            </linearGradient>
            {waterSteps.map(({ color, light, shade, y }) => (
              <linearGradient id={`${id}-drop-${y}`} key={y} x1="0" x2="1" y1=".05" y2="1">
                <stop stopColor={light} />
                <stop offset=".62" stopColor={color} />
                <stop offset="1" stopColor={shade} />
              </linearGradient>
            ))}
          </defs>

          <g className="wb4-filled" clipPath={`url(#${id}-rising-water)`}>
            {waterSteps.map(({ y, side, dropX, color }) => {
              const tip = dropX + 66;
              const left = side === 'left';
              const shoulder = left ? 668 : 812;
              return (
                <g key={y} className="wb4-ribbon" fill={color}>
                  <use href={`#${id}-ribbon`}
                    transform={placeContour(ribbon.bounds, shoulder, y, tip - shoulder, rowHeight + .3)} />
                  {/* Join the side ribbon under the narrower shoulder of the bottle. */}
                  <rect x={left ? 600 : 738} y={y} width={left ? 142 : 139} height={rowHeight} />
                </g>
              );
            })}

            <g className="wb4-bottle-shadow" fill="#092c54">
              <use href={`#${id}-upper`} />
              <use href={`#${id}-lower`} />
            </g>
            <g clipPath={`url(#${id}-bottle)`}>
              <rect x="626" y="72" width="225" height="61" fill="#68b4d1" />
              {waterSteps.map(({ color, y }) => (
                <rect className="wb4-bottle-band" key={y} x="626" y={y} width="225" height={rowHeight + 1} fill={color} />
              ))}
              <rect x="626" y="72" width="225" height="806" fill={`url(#${id}-glass)`} />
              <rect x="697" y="112" width="87" height="20" rx="7" fill="#092c54" />
              <path className="wb4-foam wb4-water-level" d={waterEdge}
                fill="none" stroke="#d5f8ff" strokeWidth="13" strokeLinecap="round" />
              <g className="wb4-bubbles" fill="none" stroke="#d2f5ff" strokeWidth="2.5">
                <circle cx="708" cy="836" r="8" />
                <circle cx="758" cy="783" r="12" />
                <circle cx="733" cy="732" r="5.5" />
                <circle cx="774" cy="694" r="7" />
                <circle cx="704" cy="653" r="7.5" />
              </g>
              {flow > 0 && (
                <g className="wb4-flow" key={flow} pointerEvents="none" fill="none" strokeLinecap="round"
                  style={{ '--wb4-flow-duration': `${flowDuration}ms` } as CSSProperties}>
                  {currents.map((path, index) => (
                    <g key={path} className="wb4-flow-current" data-side={index === 0 ? 'left' : 'right'}>
                      <path className="wb4-flow-ribbon" d={path} pathLength="100"
                        stroke={`url(#${id}-current)`} strokeWidth="25" />
                      <path className="wb4-flow-glint" d={path} pathLength="100"
                        stroke="#d4faff" strokeWidth="5" strokeOpacity=".78" />
                    </g>
                  ))}
                  <g className="wb4-flow-bubbles" stroke="#d2f8ff" strokeWidth="3" strokeOpacity=".77">
                    <circle cx="681" cy="296" r="9" />
                    <circle cx="803" cy="376" r="7" />
                    <circle cx="669" cy="519" r="6" />
                    <circle cx="800" cy="591" r="10" />
                    <circle cx="686" cy="771" r="8" />
                    <circle cx="799" cy="819" r="6" />
                  </g>
                </g>
              )}
            </g>

            {waterSteps.map(({ y, dropX, side, title, lines, icon: Icon, reveal }, index) => {
              const left = side === 'left';
              const headingX = left ? 242 : 1128;
              const bodyX = left ? 386 : 860;
              const dropY = y - 27;
              const iconSize = index === 3 ? 85 : 72;
              const iconX = dropX + 66 - iconSize / 2;
              return (
                <g key={y} style={{ '--wb4-copy-delay': `${reveal}ms` } as CSSProperties}>
                  <use className="wb4-drop" href={`#${id}-drop`} fill={`url(#${id}-drop-${y})`}
                    transform={placeContour(drop.bounds, dropX, dropY, 132, 228)} />
                  <g className="wb4-copy" fill="#fff">
                    <Icon x={iconX} y={y + 132 - iconSize / 2} size={iconSize} color="#f8fdff" />
                    <line x1={left ? 366 : 1112} x2={left ? 366 : 1112} y1={y + 36} y2={y + 158}
                      stroke="#fff" strokeOpacity=".6" strokeWidth="1.7" />
                    <text className="wb4-title" x={headingX} y={y + 92} textLength={title[0].length * 27}
                      lengthAdjust="spacingAndGlyphs">{title[0]}</text>
                    <text className="wb4-title wb4-title-second" x={headingX} y={y + 139} textLength={title[1].length * 27}
                      lengthAdjust="spacingAndGlyphs">{title[1]}</text>
                    <text className="wb4-description">
                      {lines.map((line, lineIndex) => <tspan key={line} x={bodyX} y={y + 67 + lineIndex * 33}>{line}</tspan>)}
                    </text>
                    <text className="wb4-step" x={bottleCenter} y={y + 65}
                      textAnchor="middle" textLength="56" lengthAdjust="spacingAndGlyphs">BƯỚC</text>
                    <text className="wb4-number" x={bottleCenter} y={y + 146}
                      textAnchor="middle" textLength="86" lengthAdjust="spacingAndGlyphs">0{index + 1}</text>
                  </g>
                </g>
              );
            })}
          </g>

          <g className="wb4-inlet" clipPath={`url(#${id}-above-water)`} fill="none" strokeLinecap="round">
            <path d={inlet} pathLength="100" stroke="#3dadde" strokeWidth="15" />
            <path d={inlet} pathLength="100" stroke="#c5f4ff" strokeWidth="4" />
          </g>
        </svg>
        <button className="wb4-trigger" type="button" aria-label="Cho nước chảy bên trong chai"
          onPointerEnter={event => { if (event.pointerType === 'mouse') startFlow(); }} onClick={startFlow} />
      </div>
      <ol className="wb4-accessible-steps">
        {waterSteps.map(({ title, lines }) => <li key={title[0] + title[1]}>{title.join(' ')}. {lines.join(' ')}</li>)}
      </ol>
    </section>
  );
}
