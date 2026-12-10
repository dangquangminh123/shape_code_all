import type { Metadata } from 'next';
import Wb4WaterBottle from '@/components/shapes/wb4-water-bottle/Wb4WaterBottle';

export const metadata: Metadata = {
  title: 'Bình nước và bốn dải giọt nước | Shape Showcase',
  description: 'Bốn bước giữ gìn nguồn nước hiện dần khi nước dâng. Rê chuột hoặc chạm để lắc nhẹ chai và làm mặt nước đung đưa.',
};

export default function WaterBottlePage() {
  return <Wb4WaterBottle />;
}
