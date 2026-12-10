import type { Metadata } from 'next';
import Cg5CreamGel from '@/components/shapes/cg5-cream-gel/Cg5CreamGel';

export const metadata: Metadata = {
  title: 'Bình kem dưỡng và năm dải gel | Shape Showcase',
  description: 'Năm bước chăm sóc da minh họa bằng bình kem dưỡng và các dải gel xen kẽ.',
};

export default function CreamGelPage() {
  return <Cg5CreamGel />;
}
