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
  // Absent = not visited, true = nearby, false = retain the mounted controls
  // but release the offscreen masks. Null is the fallback for older browsers.
  const [active, setActive] = useState<Map<number, boolean> | null>(() => new Map([[0, true], [1, true]]));
  const slots = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) {
      setActive(null);
      return;
    }

    // Reuse the last layout for the scrollbar and history restoration. Only
    // store numbers, so leaving the gallery releases the old SVG trees.
    const canSkipPaint = CSS.supports('content-visibility', 'auto')
      && CSS.supports('contain-intrinsic-height', 'auto 1px');
    const sizes = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        if (!(target instanceof HTMLElement) || !target.firstElementChild || !contentRect.height) continue;
        measuredHeights.set(Number(target.dataset.shape), contentRect.height);
        // Only skip offscreen artwork after measuring it at its natural size.
        if (canSkipPaint) {
          target.style.containIntrinsicHeight = `auto ${contentRect.height}px`;
          target.style.contentVisibility = 'auto';
        }
      }
    });
    const nearby = new IntersectionObserver(entries => {
      setActive(previous => {
        if (!previous) return null;
        const next = new Map(previous);
        for (const { target, isIntersecting } of entries) {
          const index = Number(target.getAttribute('data-shape'));
          if (isIntersecting || next.has(index)) next.set(index, isIntersecting);
        }
        return next;
      });
    }, { rootMargin: '900px 0px' });

    for (const slot of slots.current) {
      sizes.observe(slot);
      nearby.observe(slot);
    }
    return () => {
      nearby.disconnect();
      sizes.disconnect();
    };
  }, []);

  return children.map((child, index) => {
    const load = active === null || active.get(index);
    const show = hasMarkup || active === null || active.has(index);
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
