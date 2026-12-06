'use client';

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { FiAward, FiSearch, FiSettings, FiTarget, FiUsers, FiZap } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import './jar6-business-infographic.css';

type Step = {
  id: string;
  title: string;
  description: string;
  color: string;
  gradient: string;
  icon: IconType;
};

const STEPS: readonly Step[] = [
  { id: 'discover', title: 'STEP 01', description: 'Nghiên cứu thị trường, nhận diện cơ hội và tìm hiểu nhu cầu khách hàng.', color: '#d9ab17', gradient: 'linear-gradient(110deg, #ecc32b, #e1a619 57%, #c68f0e)', icon: FiSearch },
  { id: 'ideate', title: 'STEP 02', description: 'Phát triển ý tưởng nổi bật, xác định giá trị và định hướng sáng tạo.', color: '#dd7c15', gradient: 'linear-gradient(110deg, #f39b15, #e87e0e 58%, #c75b0c)', icon: FiZap },
  { id: 'build', title: 'STEP 03', description: 'Xây dựng hệ thống vận hành, phối hợp nguồn lực và tối ưu quy trình.', color: '#cb4580', gradient: 'linear-gradient(110deg, #dd5488, #c83e78 60%, #a82c66)', icon: FiSettings },
  { id: 'connect', title: 'STEP 04', description: 'Kết nối đội ngũ, chia sẻ nhiệm vụ và tăng cường hiệu quả cộng tác.', color: '#6d55bf', gradient: 'linear-gradient(110deg, #7a63d0, #6453b9 58%, #5342a4)', icon: FiUsers },
  { id: 'focus', title: 'STEP 05', description: 'Đặt mục tiêu rõ ràng, theo dõi tiến độ và cải thiện kết quả thực tế.', color: '#20ae90', gradient: 'linear-gradient(110deg, #29c5a5, #1cad88 58%, #128f77)', icon: FiTarget },
  { id: 'succeed', title: 'STEP 06', description: 'Ghi nhận thành tựu, đánh giá tác động và tiếp tục phát triển bền vững.', color: '#137fb5', gradient: 'linear-gradient(110deg, #2196d0, #137cb6 58%, #095d96)', icon: FiAward },
];

type JarStyle = CSSProperties & { '--jar6-accent': string; '--jar6-gradient': string };

const shakeFrames = [
  { transform: 'none', offset: 0 },
  { transform: 'translateX(-.28em) rotate(-3.2deg)', offset: .19 },
  { transform: 'translateX(.28em) rotate(3.2deg)', offset: .39 },
  { transform: 'translateX(-.15em) rotate(-1.75deg)', offset: .59 },
  { transform: 'translateX(.08em) rotate(.8deg)', offset: .78 },
  { transform: 'none', offset: 1 },
];

export default function Jar6BusinessInfographic() {
  const headingId = useId();
  const jar = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation | null>(null);
  const controls = useRef<Array<HTMLButtonElement | null>>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const shake = useCallback(() => {
    const node = jar.current;
    if (!node?.animate || motion.current?.playState === 'running') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    motion.current = node.animate(shakeFrames, { duration: 950, easing: 'ease-in-out' });
  }, []);

  useEffect(() => {
    const node = jar.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      shake();
      return () => motion.current?.cancel();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      shake();
    }, { threshold: .2 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      motion.current?.cancel();
    };
  }, [shake]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const key = event.key;
    const next = key === 'ArrowRight' ? (index + 1) % STEPS.length
      : key === 'ArrowLeft' ? (index + STEPS.length - 1) % STEPS.length
      : key === 'ArrowDown' ? (index + 3) % STEPS.length
      : key === 'ArrowUp' ? (index + 3) % STEPS.length
      : key === 'Home' ? 0 : key === 'End' ? STEPS.length - 1 : null;

    if (next !== null) {
      event.preventDefault();
      controls.current[next]?.focus();
    } else if (key === 'Escape') {
      event.preventDefault();
      setSelected(null);
    }
  }

  return (
    <section className="jar6-module" aria-labelledby={headingId} data-jar6-root="true">
      <div className="jar6-artboard">
        <header className="jar6-heading">
          <h2 id={headingId}>BUSINESS INFOGRAPHICS</h2>
          <p>IDEAS PULSE · BUILD · MAKE CONNECTIONS</p>
          <span className="jar6-heading-rule" aria-hidden="true" />
        </header>

        <div className="jar6-ground-shadow" aria-hidden="true" />
        <div ref={jar} className="jar6-jar">
          <div className="jar6-neck" aria-hidden="true" />
          <div className="jar6-lid" aria-hidden="true"><span className="jar6-lid-ribs" /></div>

          <div className="jar6-bottle">
            <div className="jar6-bottle-shine" aria-hidden="true" />
            <div className="jar6-grid" role="group" aria-label="Sáu bước phát triển kinh doanh">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <button
                    key={step.id}
                    ref={node => { controls.current[index] = node; }}
                    type="button"
                    className={'jar6-tile jar6-tile--' + (index + 1) + (selected === index ? ' is-selected' : '')}
                    style={{ '--jar6-accent': step.color, '--jar6-gradient': step.gradient } as JarStyle}
                    aria-label={step.title + ': ' + step.description}
                    aria-pressed={selected === index}
                    onClick={() => {
                      setSelected(previous => previous === index ? null : index);
                      shake();
                    }}
                    onKeyDown={event => handleKeyDown(event, index)}
                  >
                    <Icon className="jar6-tile-icon" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className="jar6-glass-highlight" aria-hidden="true" />
            <div className="jar6-glass-right" aria-hidden="true" />
            <div className="jar6-bottom-rim" aria-hidden="true" />
          </div>
        </div>

        <ol className="jar6-notes" aria-label="Mô tả sáu bước">
          {STEPS.map((step, index) => (
            <li className={'jar6-note' + (selected === index ? ' is-selected' : '')} key={step.id}
              style={{ '--jar6-accent': step.color, '--jar6-gradient': step.gradient } as JarStyle}>
              <span className="jar6-note-title">{step.title}</span>
              <span className="jar6-note-description">{step.description}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
