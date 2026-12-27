import { BsGear } from 'react-icons/bs';
import { LuLightbulb, LuMonitor, LuTarget } from 'react-icons/lu';
import './hanging-papers.css';

const papers = [
  {
    color: '#f15a24',
    lines: [
      'Watch someone work through a familiar task from start to finish.',
      'Note where they pause, repeat a step or ask for help. Pick one',
      'of those moments and find out what makes it difficult.',
    ],
    short: ['Watch a task in progress.', 'Find the step that slows', 'people down.'],
    icon: (
      <>
        <BsGear x={-14} y={-14} size={28} />
        <circle r={1.6} />
      </>
    ),
  },
  {
    color: '#ff9800',
    lines: [
      'Sketch three ways to make the difficult step a little easier.',
      'Compare them with the people who do the work every day.',
      'Choose one idea you can try with the tools you already have.',
    ],
    short: ['Sketch three ways to help.', 'Pick one idea you can', 'try today.'],
    icon: (
      <>
        <LuLightbulb x={-15.5} y={-15.5} size={31} strokeWidth={1.1} />
        <path d="M0 4V-4M-3-4H3M-5 5.5H5" stroke="currentColor" strokeWidth="1.35" />
      </>
    ),
  },
  {
    color: '#8cc63e',
    lines: [
      'Build a simple version of the idea and let someone try it out.',
      'Watch how they use it without giving instructions. Ask which',
      'details helped them and which ones they found confusing.',
    ],
    short: ['Build a simple version.', 'Let someone try it and', 'watch what happens.'],
    icon: (
      <>
        <LuMonitor x={-17.5} y={-17.5} size={35} strokeWidth={1.25} />
        <path d="M-9-7H9M-9-3H9M-9 1H9M-5 10H5" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
  {
    color: '#02accd',
    lines: [
      'Compare the time it takes to finish the task before and after',
      'the change. Check whether people need less help and use',
      'what you learned to decide which detail to improve next.',
    ],
    short: ['Compare the results.', 'Use what you learned', 'to plan the next step.'],
    icon: (
      <>
        <LuTarget x={-15} y={-15} size={30} strokeWidth={1.1} />
        <path d="M-17 0H0M-19-3l3 3-3 3m3-6 3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
] as const;

// All four attachment points are measured in the 782 × 900 reference frame.
const rowTop = (index: number) => `${(85.3 + index * 190.9) / 900 * 100}%`;

export default function HangingPapers() {
  return (
    <section className="hp4-section" id="hp4-hanging-papers" aria-label="Bốn tờ giấy treo">
      <ol className="hp4-art" lang="en">
        {papers.map(({ color, lines, short, icon }, i) => {
          const heading = `INFOGRAPHIC OPTION 0${i + 1}`;
          return (
            <li key={heading} className="hp4-row" style={{ top: rowTop(i) }}>
              <div className="hp4-swing">
                <div className="hp4-shadow" aria-hidden="true" />
                <div className="hp4-paper" style={{ backgroundColor: color }}>
                  <svg className="hp4-content" viewBox="0 0 468 161" role="img"
                    aria-label={`${heading}. ${lines.join(' ')}`} textAnchor="middle" fill="currentColor">
                    <text className="hp4-title" x="234" y="52.5">{heading}</text>
                    <path className="hp4-rule" d="M104 59H364" stroke="currentColor" strokeWidth=".75" />
                    <text className="hp4-copy" y="69">
                      {lines.map((line, j) => <tspan key={line} x="234" dy={j ? "1.1em" : 0}>{line}</tspan>)}
                    </text>
                    <text className="hp4-short">
                      {short.map((line, j) => <tspan key={line} x="234" y={63 + 22 * j}>{line}</tspan>)}
                    </text>
                    <g className="hp4-icon"><g transform="translate(234 115)">{icon}</g></g>
                  </svg>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
