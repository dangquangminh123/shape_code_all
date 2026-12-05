'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import {
  CD10_ASSET_BASE,
  CD10_BOTTLE_STEPS,
  CD10_MASK_FILES,
  CD10_TUBE_STEPS,
  type Cd10MaskRole,
  type Cd10Masks,
} from './cd10-cosmetic-duo.config';
import './cd10-cosmetic-duo.css';

type Cd10Style = CSSProperties & { [key: `--cd10-${string}`]: string };

const TOTAL_STEPS = CD10_BOTTLE_STEPS.length + CD10_TUBE_STEPS.length;

export interface Cd10CosmeticDuoProps {
  masks?: Cd10Masks;
  className?: string;
}

export default function Cd10CosmeticDuo({ masks = {}, className = '' }: Cd10CosmeticDuoProps) {
  const headingId = useId();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = hoveredIndex ?? focusedIndex ?? selectedIndex;

  const maskUrl = (role: Cd10MaskRole) =>
    `url("${masks[role] ?? `${CD10_ASSET_BASE}/${CD10_MASK_FILES[role]}`}")`;

  const moduleStyle: Cd10Style = {
    '--cd10-mask-bottle-frame': maskUrl('bottleFrame'),
    '--cd10-mask-pump-head': maskUrl('pumpHead'),
    '--cd10-mask-pump-collar': maskUrl('pumpCollar'),
    '--cd10-mask-bottle-b1': maskUrl('bottleBand01'),
    '--cd10-mask-bottle-b2': maskUrl('bottleBand02'),
    '--cd10-mask-bottle-b3': maskUrl('bottleBand03'),
    '--cd10-mask-bottle-b4': maskUrl('bottleBand04'),
    '--cd10-mask-bottle-b5': maskUrl('bottleBand05'),
    '--cd10-mask-bottle-b6': maskUrl('bottleBand06'),
    '--cd10-mask-tube-shell': maskUrl('tubeShell'),
    '--cd10-mask-tube-crimps': maskUrl('tubeCrimps'),
    '--cd10-mask-tube-b1': maskUrl('tubeBand01'),
    '--cd10-mask-tube-b2': maskUrl('tubeBand02'),
    '--cd10-mask-tube-b3': maskUrl('tubeBand03'),
    '--cd10-mask-tube-b4': maskUrl('tubeBand04'),
    '--cd10-mask-cap-top': maskUrl('tubeCapTop'),
    '--cd10-mask-cap-bottom': maskUrl('tubeCapBottom'),
  };

  function toggleSelect(index: number) {
    setSelectedIndex((prev) => (prev === index ? null : index));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = TOTAL_STEPS - 1;
    let next: number | null = null;

    if (event.key === 'ArrowDown') {
      next = (index + 1) % TOTAL_STEPS;
    } else if (event.key === 'ArrowUp') {
      next = (index + last) % TOTAL_STEPS;
    } else if (event.key === 'ArrowRight') {
      next = index < 6 ? Math.min(6 + Math.floor((index * 4) / 6), 9) : (index + 1) % TOTAL_STEPS;
    } else if (event.key === 'ArrowLeft') {
      next = index >= 6 ? Math.min(Math.round(((index - 6) * 5) / 3), 5) : (index + last) % TOTAL_STEPS;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = last;
    }

    if (next !== null) {
      event.preventDefault();
      stepRefs.current[next]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setSelectedIndex(null);
      setHoveredIndex(null);
      event.currentTarget.blur();
    }
  }

  return (
    <section
      className={`cd10-module ${className}`.trim()}
      aria-labelledby={headingId}
      data-cd10-root="true"
      style={moduleStyle}
    >
      <h2 id={headingId} className="cd10-visually-hidden">
        Infographic bộ đôi chai vòi nhấn 6 bước và tuýp mỹ phẩm 4 bước
      </h2>

      <div className="cd10-grid">
        {/* ================================================================
            LEFT COLUMN: 6-Band Pump Dispenser Bottle (shape chai + 1..8.svg)
            ================================================================ */}
        <div className="cd10-vessel-col">
          <div className="cd10-bottle" role="group" aria-label="Chai vòi nhấn 6 bước">
            <div className="cd10-bottle__frame" aria-hidden="true">
              <div className="cd10-pump-head" />
              <div className="cd10-pump-collar" />
              {CD10_BOTTLE_STEPS.map((step) => (
                <span
                  key={step.id}
                  className={`cd10-bottle-band cd10-bottle-band--${step.band} cd10-theme--${step.theme}${activeIndex === step.globalIndex ? ' is-active' : ''}${selectedIndex === step.globalIndex ? ' is-selected' : ''}`}
                />
              ))}
            </div>

            <div className="cd10-bottle__bands">
              {CD10_BOTTLE_STEPS.map((step) => {
                const Icon = step.icon;
                const isSelected = selectedIndex === step.globalIndex;
                return (
                  <button
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[step.globalIndex] = el;
                    }}
                    type="button"
                    className={`cd10-bottle-step cd10-bottle-band--${step.band} cd10-theme--${step.theme}`}
                    aria-pressed={isSelected}
                    aria-label={`Chai vòi nhấn bước ${step.number}. ${step.title}: ${step.description}`}
                    onClick={() => toggleSelect(step.globalIndex)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') setHoveredIndex(step.globalIndex);
                    }}
                    onPointerLeave={() => setHoveredIndex(null)}
                    onFocus={() => setFocusedIndex(step.globalIndex)}
                    onBlur={() => setFocusedIndex((prev) => (prev === step.globalIndex ? null : prev))}
                    onKeyDown={(e) => handleKeyDown(e, step.globalIndex)}
                  >
                    <span className="cd10-num cd10-bottle-step__num" aria-hidden="true">
                      {step.number}
                    </span>
                    <span className={`cd10-copy cd10-copy--${step.copyAlign}`}>
                      <span className="cd10-copy__head">
                        <span className="cd10-step-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="cd10-copy__title">{step.title}</span>
                      </span>
                      <span className="cd10-copy__desc">{step.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="cd10-bottle__reflection" aria-hidden="true" />
          </div>
        </div>

        {/* ================================================================
            RIGHT COLUMN: 4-Band Cosmetic Squeeze Tube (shape chai x2 + 9..14.svg)
            ================================================================ */}
        <div className="cd10-vessel-col">
          <div className="cd10-tube" role="group" aria-label="Tuýp mỹ phẩm 4 bước">
            <div className="cd10-tube__shell" aria-hidden="true" />
            <div className="cd10-tube__crimps" aria-hidden="true" />

            <div className="cd10-tube__bands">
              {CD10_TUBE_STEPS.map((step) => {
                const Icon = step.icon;
                const isActive = activeIndex === step.globalIndex;
                const isSelected = selectedIndex === step.globalIndex;
                return (
                  <button
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[step.globalIndex] = el;
                    }}
                    type="button"
                    className={`cd10-tube-step cd10-tube-step--${step.band} cd10-theme--${step.theme}${isActive ? ' is-active' : ''}${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    aria-label={`Tuýp mỹ phẩm bước ${step.number}. ${step.title}: ${step.description}`}
                    onClick={() => toggleSelect(step.globalIndex)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'touch') setHoveredIndex(step.globalIndex);
                    }}
                    onPointerLeave={() => setHoveredIndex(null)}
                    onFocus={() => setFocusedIndex(step.globalIndex)}
                    onBlur={() => setFocusedIndex((prev) => (prev === step.globalIndex ? null : prev))}
                    onKeyDown={(e) => handleKeyDown(e, step.globalIndex)}
                  >
                    <span className="cd10-tube-step__paint" aria-hidden="true" />
                    <span className="cd10-num cd10-tube-step__num" aria-hidden="true">
                      {step.number}
                    </span>
                    <span className="cd10-tube-copy">
                      <span className="cd10-copy__head">
                        <span className="cd10-step-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="cd10-copy__title">{step.title}</span>
                      </span>
                      <span className="cd10-copy__desc">{step.description}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="cd10-tube-cap cd10-tube-cap--top" aria-hidden="true" />
            <div className="cd10-tube-cap cd10-tube-cap--bottom" aria-hidden="true" />
            <div className="cd10-tube__gloss" aria-hidden="true" />
            <div className="cd10-tube__reflection" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
