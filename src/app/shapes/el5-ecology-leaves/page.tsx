import type { Metadata } from 'next';
import EcologyLeaves from '@/components/shapes/el5-ecology-leaves/EcologyLeaves';

export const metadata: Metadata = {
  title: 'Năm bước sống xanh | Shape Showcase',
  description: 'Năm cụm lá đung đưa trong gió, mỗi cụm mang một gợi ý sống xanh.',
};

export default function EcologyLeavesPage() {
  return <EcologyLeaves />;
}
