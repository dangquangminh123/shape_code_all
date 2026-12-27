import type { ReactNode } from 'react';
import { LuCircle } from 'react-icons/lu';
import './swot-clover.css';

const assets = '/assets/shapes/cl4-swot-clover';

// Each leaf starts at the center. Reflect the same silhouette into four quadrants.
const leaves = [
  {
    letter: 'S', name: 'STRENGTH', sx: -1, sy: -1,
    light: '#fbc833', dark: '#e8b12b', edge: '#fac83a', core: '#e8b12b',
    label: [-124, -120, 143], initial: [-38, -17.5, 35],
  },
  {
    letter: 'W', name: 'WEAKNESS', sx: 1, sy: -1,
    light: '#9cbc3d', dark: '#799934', edge: '#94b636', core: '#719530',
    label: [123, -120, 151], initial: [37, -17, 50],
  },
  {
    letter: 'O', name: 'OPPORTUNITY', sx: -1, sy: 1,
    light: '#ac3025', dark: '#8e261b', edge: '#aa332a', core: '#982a21',
    label: [-124, 136, 174], initial: [-36, 58, 45],
  },
  {
    letter: 'T', name: 'THREAT', sx: 1, sy: 1,
    light: '#1160a9', dark: '#18499a', edge: '#0e60a6', core: '#124d9d',
    label: [122, 135, 105], initial: [37, 58, 31],
  },
] as const;

// The two right-hand labels share the curved A from the reference.
function LeafLabel({ name, label: [x, y, width] }: typeof leaves[number]) {
  const [prefix, suffix] = name.split('A');
  const stem = name === 'WEAKNESS' ? 43 : 71;
  return (
    <g className="cl4-label" aria-label={name} transform={`translate(${x - width / 2} ${y})`} textAnchor="start">
      {suffix ? (
        <>
          <text textLength={stem - 2} lengthAdjust="spacingAndGlyphs">{prefix}</text>
          <path transform={`translate(${stem} 0)`} d="M0 0v-8C0-22 17-22 17-8Q17-2 12 4H10
            Q12.5-3 12.5-8C12.5-19 4.7-19 4.7-9V-6H10V-4H4.7V0Z" />
          <text x={stem + 19} textLength={width - stem - 19} lengthAdjust="spacingAndGlyphs">{suffix}</text>
        </>
      ) : (
        <text textLength={width} lengthAdjust="spacingAndGlyphs">{name}</text>
      )}
    </g>
  );
}

function CloverMasks() {
  return (
    <defs>
      <mask id="cl4-leaf-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="231" height="231">
        <image href={`${assets}/cl4-leaf.svg`} width="231" height="231" />
      </mask>
      <mask id="cl4-circle-mask" maskUnits="userSpaceOnUse" x="-88.3" y="-88.3" width="176.6" height="176.6">
        <image href={`${assets}/cl4-circle.svg`} x="-88.3" y="-88.3" width="176.6" height="176.6" />
      </mask>
      <mask id="cl4-quarter-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="90" height="90">
        <image href={`${assets}/cl4-quarter.svg`} width="90" height="90" transform="translate(0 90) scale(1 -1)" />
      </mask>
      <rect id="cl4-shape" width="231" height="231" mask="url(#cl4-leaf-mask)" />
      <use id="cl4-rim" href="#cl4-shape" transform="translate(-1 -1) scale(1.07359)" />
      <filter id="cl4-blur" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation="2" />
      </filter>
      <linearGradient id="cl4-crease" x2="100%" y2="100%" gradientTransform="rotate(-90 .5 .5)">
        <stop offset="0" stopColor="#000" stopOpacity=".04" />
        <stop offset=".5" stopColor="#000" stopOpacity=".019" />
        <stop offset=".5" stopColor="#fff" stopOpacity=".022" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      {leaves.map(({ letter, dark, light, edge, core }) => (
        <g key={letter}>
          <linearGradient id={`cl4-face-${letter}`} x2="100%" y2="100%">
            <stop offset="0" stopColor={light} />
            <stop offset=".47" stopColor={light} />
            <stop offset=".93" stopColor={dark} />
          </linearGradient>
          <linearGradient id={`cl4-edge-${letter}`} x2="78%" y2="100%">
            <stop offset="0" stopColor={dark} />
            <stop offset="1" stopColor={edge} />
          </linearGradient>
          <linearGradient id={`cl4-core-${letter}`}>
            <stop stopColor={core} />
            <stop offset=".82" stopColor={light} />
          </linearGradient>
        </g>
      ))}
    </defs>
  );
}

// Apply the same flight to the drop shadow and the leaf, keeping the shadows behind all four leaves.
function FlyingLeaf({ leaf: { letter, sx, sy }, children }: { leaf: typeof leaves[number], children: ReactNode }) {
  return (
    <g transform={`scale(${sx} ${sy})`}>
      <g className={`cl4-drift cl4-${letter}`}>
        <g className="cl4-flutter">{children}</g>
      </g>
    </g>
  );
}

export default function SwotClover() {
  return (
    <section id="cl4-swot-clover" className="cl4-section">
      <svg className="cl4-art" viewBox="0 0 685 560" role="img" aria-labelledby="cl4-title cl4-description">
        <title id="cl4-title">Cỏ bốn lá SWOT</title>
        <desc id="cl4-description" lang="en">Strength, weakness, opportunity, threat.</desc>
        <CloverMasks />
        <g transform="translate(347 275)">
          <g filter="url(#cl4-blur)" fill="#14151a">
            {leaves.map(leaf => (
              <FlyingLeaf key={leaf.letter} leaf={leaf}>
                {[2, 5, 8, 11, 14, 17, 20].map(d => (
                  <use key={d} href="#cl4-rim" x={-leaf.sx * d} y={leaf.sy * d} opacity=".082" />
                ))}
              </FlyingLeaf>
            ))}
          </g>

          {leaves.map(leaf => (
            <FlyingLeaf key={leaf.letter} leaf={leaf}>
              <g className="cl4-leaf">
                <use href="#cl4-rim" fill="white" />
                <use href="#cl4-shape" x="7.5" y="7.5" fill={`url(#cl4-edge-${leaf.letter})`} />
                <g transform="translate(17.5 17.5) scale(.91342)">
                  <use href="#cl4-shape" fill={`url(#cl4-face-${leaf.letter})`} />
                  <use href="#cl4-shape" fill="url(#cl4-crease)" />
                </g>
                <g transform={`scale(${leaf.sx} ${leaf.sy})`}>
                  <LeafLabel {...leaf} />
                </g>
              </g>
            </FlyingLeaf>
          ))}

          <g className="cl4-center">
            <LuCircle x={-112.2} y={-112.2} size={224.4} fill="white" strokeWidth={0} />
            <g mask="url(#cl4-circle-mask)">
              {leaves.map(({ letter, sx, sy }) => (
                <g key={letter} transform={`scale(${sx} ${sy}) translate(-.5 -.5)`}>
                  <rect width="90" height="90" mask="url(#cl4-quarter-mask)" fill={`url(#cl4-core-${letter})`} />
                </g>
              ))}
            </g>
            {leaves.map(({ letter, initial }) => (
              <text key={letter} className={`cl4-letter cl4-${letter}`} x={initial[0]} y={initial[1]}
                textLength={initial[2]} lengthAdjust="spacingAndGlyphs">{letter}</text>
            ))}
          </g>
        </g>
      </svg>
    </section>
  );
}
