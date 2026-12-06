import type { Metadata } from 'next';
import Bc4Briefcase from '@/components/shapes/bc4-briefcase/Bc4Briefcase';

export const metadata: Metadata = {
  title: 'Chiếc cặp bốn bước xây dựng dự án | Shape Showcase',
  description: 'Chiếc cặp bốn dải màu mở cuộn từ phải sang trái, với bốn bước xây dựng dự án.',
};

export default function BriefcasePage() {
  return <Bc4Briefcase />;
}
