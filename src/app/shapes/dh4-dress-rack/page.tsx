import type { Metadata } from 'next';
import Dh4DressRack from '@/components/shapes/dh4-dress-rack/Dh4DressRack';

export const metadata: Metadata = {
  title: 'Giá treo bộ sưu tập bốn váy | Shape Showcase',
  description: 'Bốn váy trên cùng một sào, với các dải thông tin so le. Rê chuột hoặc chạm để váy và móc đung đưa.',
};

export default function DressRackPage() {
  return <Dh4DressRack />;
}
