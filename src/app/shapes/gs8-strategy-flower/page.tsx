import type { Metadata } from 'next';
import Gs8StrategyFlower from '@/components/shapes/gs8-strategy-flower/Gs8StrategyFlower';

export const metadata: Metadata = {
  title: 'Bông hoa tám bước hoạch định chiến lược | Shape Showcase',
  description: 'Tám cánh hoa màu bao quanh địa cầu, lần lượt nở khi cuộn tới.',
};

export default function StrategyFlowerPage() {
  return <Gs8StrategyFlower />;
}
