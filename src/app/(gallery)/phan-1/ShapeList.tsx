'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import styles from './ShapeList.module.css';

const subscribe = () => () => {};
const measuredHeights = new Map<number, number>();

export default function ShapeList({ children }: { children: ReactNode[] }) {
  // Keep the static markup on direct visits. On client-side returns, rebuild
  // only nearby shapes. Both paths load SVG masks as the user scrolls.
  const hydrating = useSyncExternalStore(subscribe, () => false, () => true);
  const [hasMarkup] = useState(hydrating);
  const [ready, setReady] = useState<Set<number> | null>(() => new Set([0, 1]));
  const slots = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) {
      setReady(null);
      return;
    }

    // Reuse the last layout for the scrollbar and history restoration. Only
    // store numbers, so leaving the gallery releases the old SVG trees.
    const sizes = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        if (target.firstElementChild && contentRect.height > 0) {
          measuredHeights.set(Number(target.getAttribute('data-shape')), contentRect.height);
        }
      }
    });
    const nearby = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting);
      if (!entering.length) return;
      entering.forEach(({ target }) => nearby.unobserve(target));
      setReady(previous => {
        if (!previous) return null;
        const next = new Set(previous);
        entering.forEach(({ target }) => next.add(Number(target.getAttribute('data-shape'))));
        return next;
      });
    }, { rootMargin: '900px 0px' });

    for (const slot of slots.current) {
      sizes.observe(slot);
      if (slot.classList.contains(styles.deferred)) nearby.observe(slot);
    }
    return () => {
      nearby.disconnect();
      sizes.disconnect();
    };
  }, []);

  return children.map((child, index) => {
    const load = ready === null || ready.has(index);
    const show = hasMarkup || load;
    return (
      <div
        key={index}
        data-shape={index}
        className={load ? undefined : styles.deferred}
        ref={node => { if (node) slots.current[index] = node; }}
        style={show ? undefined : { height: measuredHeights.get(index) ?? 'min(80vw, 720px)' }}
      >
        {show ? child : null}
      </div>
    );
  });
}
