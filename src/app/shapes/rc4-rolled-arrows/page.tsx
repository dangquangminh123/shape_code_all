import type { Metadata } from 'next';
import Rc4RolledArrows from '@/components/shapes/rc4-rolled-arrows/Rc4RolledArrows';

export const metadata: Metadata = {
  title: 'RC4 — Cuộn giấy mũi tên bốn bước | Shape Showcase',
  description: 'Bốn cuộn giấy bạc 3D mở dải mũi tên từ phải sang trái, nội dung mới và React Icons trên nền trắng.',
};

export default function Rc4RolledArrowsPage() {
  return <Rc4RolledArrows />;
}
