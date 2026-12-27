import { LuCircle } from 'react-icons/lu';
import './personal-swot.css';

const assets = '/assets/shapes/sw4-personal-swot';

// The four silhouettes have different bounds. The pins and initials share
// the question columns rather than the centers of the mask rectangles.
const pieces = [
  {
    key: 's', name: 'STRENGTH', color: '#e15b49',
    x: 305.5, y: 271, width: 223, height: 262.5,
    column: 417, pin: 308.5, end: 189.5, labelX: 285.5, labelY: 407.5,
    lines: ['Điểm mạnh', 'của tôi là gì?'],
    initial: (
      <path d="M439 356H427V352C427 345 409 345 409 355C409 360 416 363 424 366
        C434 370 441 375 441 386C441 399 431 406 418 406C408 406 400 402 394.5 396
        L402 387C407 392 412 395 418 395C424 395 428 392 428 387C428 381 420 378 413 375
        C403 371 396 366 396 356C396 343 406 336.5 419 336.5C430 336.5 439 341 439 349Z" />
    ),
  },
  {
    key: 'w', name: 'WEAKNESS', color: '#399cc1',
    x: 519.5, y: 271, width: 262.5, height: 210.5,
    column: 672, pin: 308.5, end: 189.5, labelX: 803, labelY: 407.5,
    lines: ['Tôi cần cải thiện', 'điều gì?'],
    initial: (
      <path d="M626 337H637Q641 337 642 342L652 388L666.5 337H678L692 388L702 342Q703 337 707 337
        H718V347H715Q713 347 712 350L699 405.5H685L672 358L659 405.5H645L632 350Q631 347 629 347H626Z" />
    ),
  },
  {
    key: 'o', name: 'OPPORTUNITIES', color: '#669b6c',
    x: 305.5, y: 513.5, width: 262, height: 212,
    column: 417, pin: 684.5, end: 805.5, labelX: 286.5, labelY: 600,
    lines: ['Tôi có thể', 'tận dụng những', 'cơ hội nào?'],
    initial: <ellipse cx="417.5" cy="615" rx="29" ry="29" fill="none" stroke="white" strokeWidth="12.5" />,
  },
  {
    key: 't', name: 'THREATS', color: '#db903c',
    x: 559.5, y: 463, width: 222.5, height: 262.5,
    column: 672, pin: 684.5, end: 797.5, labelX: 803.5, labelY: 600,
    lines: ['Điều gì cản trở', 'nỗ lực của tôi', 'để thành công?'],
    initial: (
      <path d="M642 598V586Q642 581 647 581H697Q702 581 702 586V598H691V593Q691 591 689 591H678.5
        V649.5H665.5V591H655Q653 591 653 593V598Z" />
    ),
  },
] as const;

export default function PersonalSwot() {
  return (
    <section id="sw4-personal-swot" className="sw4-section">
      <svg className="sw4-art" viewBox="0 0 1024 1024" role="img" aria-labelledby="sw4-title" aria-describedby="sw4-description">
        <title id="sw4-title">Bốn câu hỏi SWOT cá nhân</title>
        <desc id="sw4-description">{pieces.map(p => `${p.name}. ${p.lines.join(' ')}`).join(' ')}</desc>
        <defs>
          {pieces.map(({ key, width, height }) => (
            <mask key={key} id={`sw4-mask-${key}`} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
              <image href={`${assets}/sw4-${key}.svg`} width={width} height={height} preserveAspectRatio="none" />
            </mask>
          ))}
        </defs>

        <rect width="1024" height="33.5" fill="#db1f2a" />
        <rect y="990.5" width="1024" height="33.5" fill="#21205e" />

        {pieces.map(({ key, color, x, y, width, height }) => (
          <g key={key} transform={`translate(${x} ${y})`}>
            <g className={`sw4-piece sw4-${key}`}>
              <rect fill={color} width={width} height={height} mask={`url(#sw4-mask-${key})`} />
            </g>
          </g>
        ))}

        {pieces.map(({ key, name, color, column, pin, end, lines, initial, labelX, labelY }) => (
          <g key={key} className="sw4-content">
            <g className="sw4-initial" fill="white">{initial}</g>
            <text className="sw4-name" x={labelX} y={labelY} fill={color} textAnchor={labelX < column ? 'end' : 'start'}>
              {name}
            </text>
            <g transform={`translate(${column} ${pin})`}>
              <line className="sw4-line" y2={end - pin} stroke="currentColor" strokeOpacity=".63" />
              <g className="sw4-pin">
                <LuCircle x="-7.5" y="-7.5" size={15} strokeWidth={3.2} fill="white" />
              </g>
            </g>
            <text className="sw4-question" fill="currentColor" textAnchor="middle">
              {lines.map((line, i) => (
                <tspan key={line} x={column} y={(pin > end ? 129 : 848) + i * 37}>{line}</tspan>
              ))}
            </text>
          </g>
        ))}
      </svg>
    </section>
  );
}
