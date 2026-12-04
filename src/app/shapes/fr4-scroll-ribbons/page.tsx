import type { Metadata } from 'next';
import Fr4ScrollRibbons from '@/components/shapes/fr4-scroll-ribbons/Fr4ScrollRibbons';

export const metadata: Metadata = {
  title: 'FR4 — Bốn dải ribbon cuộn giấy | Shape Showcase',
  description: 'Bốn banner cuộn giấy xen kẽ hai đầu, số 01-04, icon React và hiệu ứng chuyển động trên nền trắng.',
};

export default function Fr4ScrollRibbonsPage() {
  return <Fr4ScrollRibbons />;
}
