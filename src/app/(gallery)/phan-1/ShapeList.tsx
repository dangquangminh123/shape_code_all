'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

const subscribe = () => () => {};
const measuredHeights = new Map<number, number>();

export default function ShapeList({ children }: { children: ReactNode[] }) {
  // Hydrate all shapes on a direct visit, keeping the complete static HTML for
  // no-JS clients. Client-side returns only need the first screen immediately.
  const hydrating = useSyncExternalStore(subscribe, () => false, () => true);
  const [mounted, setMounted] = useState<Set<number> | null>(() => hydrating ? null : new Set([0]));
  const slots = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) {
      setMounted(null);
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
      setMounted(previous => {
        if (!previous) return null;
        const next = new Set(previous);
        entering.forEach(({ target }) => next.add(Number(target.getAttribute('data-shape'))));
        return next;
      });
    }, { rootMargin: '900px 0px' });

    for (const slot of slots.current) {
      sizes.observe(slot);
      if (!slot.firstElementChild) nearby.observe(slot);
    }
    return () => {
      nearby.disconnect();
      sizes.disconnect();
    };
  }, []);

  return children.map((child, index) => {
    const show = mounted === null || mounted.has(index);
    return (
      <div
        key={index}
        data-shape={index}
        ref={node => { if (node) slots.current[index] = node; }}
        style={show ? undefined : { height: measuredHeights.get(index) ?? 'min(80vw, 720px)' }}
      >
        {show ? child : null}
      </div>
    );
  });
}
