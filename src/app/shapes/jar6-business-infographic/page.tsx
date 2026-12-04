import type { Metadata } from 'next';
import Jar6BusinessInfographic from '@/components/shapes/jar6-business-infographic/Jar6BusinessInfographic';

export const metadata: Metadata = {
  title: 'JAR6 — Business Infographics | Shape Showcase',
  description: 'Infographic lọ bạc sáu ô màu theo lưới 3 × 2, sáu chú thích ngang, SVG và animation riêng trên nền trắng.',
};

export default function Jar6BusinessInfographicPage() {
  return <Jar6BusinessInfographic />;
}
