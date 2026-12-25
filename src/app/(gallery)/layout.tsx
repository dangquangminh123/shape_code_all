'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { LuLayoutGrid, LuLightbulb } from 'react-icons/lu';
import styles from './gallery.module.css';

const parts = [
  { segment: 'phan-1', label: 'Phần 1', icon: LuLayoutGrid },
  { segment: 'phan-2', label: 'Phần 2', icon: LuLightbulb },
];

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  const active = useSelectedLayoutSegment();

  return (
    <>
      <nav className={styles.navigation} aria-label="Bộ sưu tập shape">
        <div className={styles.parts}>
          {parts.map(({ segment, label, icon: Icon }) => (
            <Link
              key={segment}
              href={`/${segment}`}
              prefetch={active !== segment}
              aria-current={active === segment ? 'page' : undefined}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
      {children}
    </>
  );
}
